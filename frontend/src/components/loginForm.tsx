import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";


const LoginForm = () => {
  return (

    //TODO: onclick handle submit
    <form className="h-full">
      <Field>
        <FieldLabel htmlFor="email">
          Email
        </FieldLabel>
        <Input id="email" type="email" required placeholder="example@gmail.com" />
      </Field>

      <Field>
        <FieldLabel htmlFor="password">
          Password
        </FieldLabel>
        <Input id="password" type="password" required placeholder="password" />
      </Field>

      <Button type="submit">Login</Button>
    </form>
  )
}

export default LoginForm;
