from fastapi import APIRouter, Request
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse

template = Jinja2Templates('app/templates')

router = APIRouter(prefix='/api/v1/auth')

@router.get('/login', response_class=HTMLResponse, name='loginPage') # name is used for login and signup redirect
def login(request: Request):
	return template.TemplateResponse(request, 'login.html')

@router.get('/signup', response_class=HTMLResponse, name='signupPage')
def signup(request: Request):
	return template.TemplateResponse(request, 'signup.html')