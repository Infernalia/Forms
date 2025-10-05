import React from 'react';

const Form1 = () => {
  return (
    <div>
      <h1><b>This is Form-1</b></h1>
      <form action="/signup" method="post">
        <h2>Sign Up</h2>

        <label htmlFor="fullname">Full Name:</label><br />
        <input type="text" id="fullname" name="fullname" required /><br /><br />

        <label htmlFor="email">Email:</label><br />
        <input type="email" id="email" name="email" required /><br /><br />

        <label htmlFor="password">Password:</label><br />
        <input type="password" id="password" name="password" required /><br /><br />

        <label htmlFor="confirm">Confirm Password:</label><br />
        <input type="password" id="confirm" name="confirm" required /><br /><br />

        <input type="checkbox" id="terms" name="terms" required />
        <label htmlFor="terms">I agree to the Terms & Conditions</label><br /><br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Form1;