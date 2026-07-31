from pydantic import BaseModel, Field

# info from login page
class LoginRequest(BaseModel):
	email: str
	password: str = Field(min_length=8)

# info from signup page
class SignupRequest(BaseModel):
	first_name: str
	last_name: str
	email: str
	password: str
	confirm_password: str