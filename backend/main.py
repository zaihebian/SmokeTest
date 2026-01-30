"""
Smoke Test Engine - Backend API
MVP Version: Landing Page + Event Tracking + AI Chat + Conversion Report
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import uuid
import os

app = FastAPI(title="Smoke Test Engine API", version="1.0.0")

# CORS 配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==================== 内存数据库（MVP 简化版）====================
# 生产环境请替换为 PostgreSQL

db = {
    "projects": {},      # project_id -> project_data
    "events": [],        # 所有事件
    "leads": [],         # 收集的邮箱
    "chats": [],         # 聊天记录
}

# ==================== 数据模型 ====================
# 此处集成了Pydantic模型中的BaseModel基类；可进行数据验证；
# 数据序列化——提供dict()、json()等方法将对象转换成字典或者json格式
# 反序列化——从字典或者json数据创建模型实例并进行类型转换和验证

# 定义Project创建模型
class ProjectCreate(BaseModel):
    business_description: str
    target_customer: str
    value_promise: str

class ProjectResponse(BaseModel):
    id: str
    business_description: str
    target_customer: str
    value_promise: str
    headline: str
    value_text: str
    page_url: str
    created_at: str

class EventTrack(BaseModel):
    project_id: str
    visitor_id: str
    event_type: str  # visit | click | submit

class LeadCapture(BaseModel):
    project_id: str
    email: str
    visitor_id: Optional[str] = None

class ChatMessage(BaseModel):
    project_id: str
    visitor_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str
    visitor_id: str

class ConversionReport(BaseModel):
    visits: int
    clicks: int
    submissions: int
    leads: int
    conversion_rate: float
    chat_sessions: int

# ==================== Landing Page 生成服务 ====================

def generate_headline(business_description: str) -> str:
    """根据业务描述生成标题（MVP 简化版）"""
    # 简单规则生成，生产环境可接入 LLM
    words = business_description.split()[:5]
    if len(words) < 3:
        return f"Discover {business_description}"
    return f"Transform Your {' '.join(words[:3]).title()}"

def generate_value_text(value_promise: str, target_customer: str) -> str:
    """根据价值承诺生成说明文字"""
    return f"Built for {target_customer}. {value_promise}"

# ==================== AI Chat 服务 ====================

QUALIFYING_QUESTIONS = [
    "What's your biggest challenge with this right now?",
    "How are you currently solving this problem?",
    "What would success look like for you?",
    "When are you looking to make a decision?",
    "What's your budget range for a solution like this?",
]

def generate_ai_reply(project_id: str, user_message: str, visitor_id: str) -> str:
    """
    生成 AI 回复（MVP 简化版）
    生产环境请替换为真实 LLM API 调用
    """
    project = db["projects"].get(project_id)
    if not project:
        return "I'm sorry, I couldn't find the project information."
    
    # 获取该访客的聊天历史
    visitor_chats = [c for c in db["chats"] if c["visitor_id"] == visitor_id]
    chat_count = len([c for c in visitor_chats if c["role"] == "user"])
    
    # 根据对话轮次选择问题
    question_index = min(chat_count, len(QUALIFYING_QUESTIONS) - 1)
    
    # 构建回复
    context = project["business_description"]
    
    # 简单的意图识别和回复
    user_lower = user_message.lower()
    
    if any(word in user_lower for word in ["price", "cost", "pricing", "how much"]):
        reply = f"Great question about pricing! We'd love to discuss options that fit your needs. {QUALIFYING_QUESTIONS[4]}"
    elif any(word in user_lower for word in ["how", "work", "what"]):
        reply = f"Thanks for your interest! Our solution focuses on {context[:100]}... {QUALIFYING_QUESTIONS[question_index]}"
    elif any(word in user_lower for word in ["yes", "interested", "sure", "okay"]):
        reply = f"Excellent! I'd love to learn more about your specific situation. {QUALIFYING_QUESTIONS[question_index]}"
    else:
        reply = f"Thank you for sharing! {QUALIFYING_QUESTIONS[question_index]}"
    
    return reply

# ==================== API 端点 ====================

@app.get("/")
def root():
    return {"message": "Smoke Test Engine API", "version": "1.0.0"}

# --- 项目管理 ---

@app.post("/api/projects", response_model=ProjectResponse)
def create_project(project: ProjectCreate):
    """创建新项目并生成 Landing Page"""
    project_id = str(uuid.uuid4())[:8]
    
    headline = generate_headline(project.business_description)
    value_text = generate_value_text(project.value_promise, project.target_customer)
    
    project_data = {
        "id": project_id,
        "business_description": project.business_description,
        "target_customer": project.target_customer,
        "value_promise": project.value_promise,
        "headline": headline,
        "value_text": value_text,
        "page_url": f"/landing/{project_id}",
        "created_at": datetime.now().isoformat(),
    }
    
    db["projects"][project_id] = project_data
    return project_data

@app.get("/api/projects/{project_id}")
def get_project(project_id: str):
    """获取项目详情"""
    project = db["projects"].get(project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@app.get("/api/projects")
def list_projects():
    """列出所有项目"""
    return list(db["projects"].values())

# --- 事件追踪 ---

@app.post("/api/events")
def track_event(event: EventTrack):
    """记录用户事件"""
    event_data = {
        "id": str(uuid.uuid4()),
        "project_id": event.project_id,
        "visitor_id": event.visitor_id,
        "event_type": event.event_type,
        "timestamp": datetime.now().isoformat(),
    }
    db["events"].append(event_data)
    return {"status": "tracked", "event_id": event_data["id"]}

# --- Lead 收集 ---

@app.post("/api/leads")
def capture_lead(lead: LeadCapture):
    """收集潜在客户邮箱"""
    lead_data = {
        "id": str(uuid.uuid4()),
        "project_id": lead.project_id,
        "email": lead.email,
        "visitor_id": lead.visitor_id,
        "created_at": datetime.now().isoformat(),
    }
    db["leads"].append(lead_data)
    
    # 同时记录 submit 事件
    if lead.visitor_id:
        track_event(EventTrack(
            project_id=lead.project_id,
            visitor_id=lead.visitor_id,
            event_type="submit"
        ))
    
    return {"status": "captured", "lead_id": lead_data["id"]}

@app.get("/api/leads/{project_id}")
def get_leads(project_id: str):
    """获取项目的所有 leads"""
    project_leads = [l for l in db["leads"] if l["project_id"] == project_id]
    return project_leads

# --- AI Chat ---

@app.post("/api/chat", response_model=ChatResponse)
def chat(message: ChatMessage):
    """AI 对话"""
    # 保存用户消息
    user_chat = {
        "id": str(uuid.uuid4()),
        "project_id": message.project_id,
        "visitor_id": message.visitor_id,
        "message": message.message,
        "role": "user",
        "timestamp": datetime.now().isoformat(),
    }
    db["chats"].append(user_chat)
    
    # 生成 AI 回复
    reply = generate_ai_reply(message.project_id, message.message, message.visitor_id)
    
    # 保存 AI 回复
    ai_chat = {
        "id": str(uuid.uuid4()),
        "project_id": message.project_id,
        "visitor_id": message.visitor_id,
        "message": reply,
        "role": "ai",
        "timestamp": datetime.now().isoformat(),
    }
    db["chats"].append(ai_chat)
    
    return ChatResponse(reply=reply, visitor_id=message.visitor_id)

@app.get("/api/chat/{project_id}/{visitor_id}")
def get_chat_history(project_id: str, visitor_id: str):
    """获取聊天历史"""
    history = [
        c for c in db["chats"] 
        if c["project_id"] == project_id and c["visitor_id"] == visitor_id
    ]
    return sorted(history, key=lambda x: x["timestamp"])

# --- 转化率报告 ---

@app.get("/api/report/{project_id}", response_model=ConversionReport)
def get_report(project_id: str):
    """生成转化率报告"""
    project_events = [e for e in db["events"] if e["project_id"] == project_id]
    
    visits = len([e for e in project_events if e["event_type"] == "visit"])
    clicks = len([e for e in project_events if e["event_type"] == "click"])
    submissions = len([e for e in project_events if e["event_type"] == "submit"])
    leads = len([l for l in db["leads"] if l["project_id"] == project_id])
    
    # 计算唯一聊天会话数
    chat_visitors = set(
        c["visitor_id"] for c in db["chats"] 
        if c["project_id"] == project_id
    )
    
    conversion_rate = (submissions / visits * 100) if visits > 0 else 0
    
    return ConversionReport(
        visits=visits,
        clicks=clicks,
        submissions=submissions,
        leads=leads,
        conversion_rate=round(conversion_rate, 2),
        chat_sessions=len(chat_visitors),
    )

# --- 调试端点 ---

@app.get("/api/debug/db")
def debug_db():
    """查看数据库状态（仅开发环境）"""
    return {
        "projects_count": len(db["projects"]),
        "events_count": len(db["events"]),
        "leads_count": len(db["leads"]),
        "chats_count": len(db["chats"]),
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
