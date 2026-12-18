import LoginForm from "./loginForm";
import { Button } from "./ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"


const LoginCard = () => {
  return (
    <Card className="flex size-96 ">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your login info</CardDescription>
        <CardAction>
          <Button>Register</Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <LoginForm />
      </CardContent>

    </Card>
  )
}

export default LoginCard;
