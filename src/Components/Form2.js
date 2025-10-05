import React from 'react';

const Form2 = () => {
  return (
    <div>
      <h1><b>This is Form-2</b></h1>
      <form action="/login" method="post">
        <h2>Login</h2>

        <label htmlFor="email">Email:</label><br />
        <input type="email" id="email" name="email" required /><br /><br />

        <label htmlFor="password">Password:</label><br />
        <input type="password" id="password" name="password" required /><br /><br />

        <input type="checkbox" id="remember" name="remember" />
        <label htmlFor="remember">Remember Me</label><br /><br />

        <button type="submit">Login</button><br /><br />

        <a href="/forgot-password">Forgot Password?</a>
      </form>
    </div>
  );
};

export default Form2;