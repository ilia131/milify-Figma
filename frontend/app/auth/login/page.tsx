'use client'


import AuthBrandHeader from '@/components/Login/AuthBrandHeader';
import LoginHeader from '@/components/Login/LoginHeader';
import LoginFooter from '@/components/Login/LoginFooter';
import LoginForm from '@/components/Login/LoginForm';

const Login = () => {


  return (
    <>
      <AuthBrandHeader />
      <section className="flex flex-col justify-center px-4">
        <LoginHeader />
        <LoginForm />
        <LoginFooter />
      </section>
    </>
    
  )
}

export default Login