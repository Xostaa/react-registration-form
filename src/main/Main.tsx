import classes from "./Main.module.css";
import { Button, styled } from "@mui/material";

const CustomButton = styled(Button)`
  && {
    font-family: "Zen Kaku Gothic Antique";
  }
`;

export default function Main() {
  function registerUser(formData: FormData) {
    const [firstName, lastName, email, pass] = [
      formData.get("userNameF"),
      formData.get("userNameL"),
      formData.get("Email"),
      formData.get("Password"),
    ];
    console.log(firstName, lastName, email, pass);
  }

  return (
    <>
      <div className={classes.container}>
        <div className={classes.title}>
          <h1>Start Your 14-Day Free Trial Today.</h1>
          <h2>NO CREDIT CARD REQUIRED!</h2>
        </div>
        <form className={classes.inputForm} action={registerUser}>
          <div className={classes.nameContainer}>
            <input
              name="userNameF"
              placeholder="First name"
              required
              autoComplete="off"
            />
            <input
              name="userNameL"
              placeholder="Last name"
              required
              autoComplete="off"
            />
          </div>
          <input 
            name="Email"
            type="email"
            placeholder="Email"
            required
            autoComplete="off" />
          <input
            name="Password"
            placeholder="Password"
            required
            autoComplete="off"
          />
          <CustomButton variant="contained" type="submit">
            Register
          </CustomButton>
        </form>
      </div>
    </>
  );
}
