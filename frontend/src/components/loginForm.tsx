import { useLoginUserMutation } from "@/features/auth/authApi";
import { Button } from "./ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { useState } from "react";
import { setCredentials } from "@/features/auth/authSlice";
import type { User } from "@/types/User";
import { useDispatch } from "react-redux";


const LoginForm = () => {
  const dispatch = useDispatch();

  const [loginUser, { isLoading, isError, error, isSuccess }] = useLoginUserMutation();


  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {

    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    if (typeof email != "string" || typeof password != "string") {
      throw new Error("Invalid email or password");
    }

    try {
      const user: User = await loginUser({
        email: email,
        password: password,
      }).unwrap()

      dispatch(setCredentials(user));
    } catch (err) {
      "data" in error ? console.log(error.data) : null;
    }

    if (isSuccess) {
      console.log("Impossible")
    }


  }

  return (
    <form className="h-full" onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">
            Email
          </FieldLabel>
          <Input id="email" name="email" type="email" required placeholder="example@gmail.com" />
          {isError && "data" in error && error.data == "Email not found" ?
            <FieldError>Email not found</FieldError> : null
          }
        </Field>

        <Field>
          <FieldLabel htmlFor="password">
            Password
          </FieldLabel>
          <Input id="password" name="password" type="password" required placeholder="password" />
          {isError && "data" in error && error.data == "Incorrect Password" ?
            <FieldError>Incorrect Password</FieldError> : null
          }
        </Field>

        <Button type="submit" disabled={isLoading}>Login</Button>
      </FieldGroup>
    </form>
  )
}

export default LoginForm;
