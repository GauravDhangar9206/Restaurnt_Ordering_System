from fastapi import APIRouter, Request, HTTPException, status
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse, JSONResponse
from app.schemas.auth import LoginRequest, SignupRequest

template = Jinja2Templates('app/templates')

router = APIRouter(prefix='/api/v1/auth')

@router.get('/login', response_class=HTMLResponse, name='loginPage') # name is used for login and signup redirect
def login(request: Request):
	return template.TemplateResponse(request, 'login.html')

@router.post('/login') # name is used for login and signup redirect
def verify_login(data:LoginRequest):

	# if emain in db : login else signup

	if data.email != 'rajat@gmail.com':  # temp for testing
		raise HTTPException(status.HTTP_404_NOT_FOUND, 'Invalid crediantials')

	print(data)

	response = JSONResponse(content={
		'redirect' : '/'
	})
	return response
	#return template.TemplateResponse(request, 'login.html')

@router.get('/signup', response_class=HTMLResponse, name='signupPage')
def signup(request: Request):
	return template.TemplateResponse(request, 'signup.html')

@router.post('/signup')
def verify_signup(data: SignupRequest):

	# if email not in db : signup else login

	# create a user
	print(data)

	response = JSONResponse(content={
			'redirect' : '/'
		}, status_code=status.HTTP_201_CREATED)
	
	return response