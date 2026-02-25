export const apiRoutes = {
  auth: {
    login: "/api/v1/customer/auth/login",
    logout: "/api/v1/customer/auth/logout",
    register: "/api/v1/customer/auth/register",  
    forgotPassword: "/api/v1/customer/auth/password/forgot",
    refresh: "/api/v1/customer/auth/refresh",
    checkAuth: "/api/v1/customer/auth/check-authentication",

    verifyEmail: "/api/customer/auth/email/verify",
    emailresend:"/api/v1/customer/auth/email/resend",

    verifymobile:"/api/v1/customer/auth/mobile/check-verify",

    emailCheckVerify: "/api/v1/customer/auth/email/verify-code",
    checkVerifyemail:"/api/v1/customer/auth/email/check-verify",
    emailSend: "/api/customer/auth/email/send",
    emailVerifyCode: "/api/customer/auth/email/verify-code",
    emailVerifyLink: "/api/v1/customer/auth/verify-email-link",

    mobileSend: "/api/v1/customer/auth/mobile/send",
    mobileVerifyCode: "/api/v1/customer/auth/mobile/verify-code",
    sendEmailVerify:'/api/v1/customer/auth/email/send',

    list: "/api/v1/customer/businesses",
    BusinessCreate: "/api/v1/customer/businesses/store",
    showBussines:"/api/v1/customer/businesses/show"
  },
  fakeAuth: {
    login: "/api/v1/customer/auth/login",
    logout: "/api/v1/customer/auth/logout",
    register: "/mock/register.json",
    forgotPassword: "/api/v1/customer/auth/password/forgot",
    refresh: "/api/v1/customer/auth/refresh",
    checkAuth: "/api/v1/customer/auth/check-authentication",

    verifyEmail: "/api/customer/auth/email/verify",
    emailresend:"/api/v1/customer/auth/email/resend",

    verifymobile:"/api/v1/customer/auth/mobile/check-verify",

    emailCheckVerify: "/api/v1/customer/auth/email/verify-code",
    checkVerifyemail:"/api/v1/customer/auth/email/check-verify",
    emailSend: "/api/customer/auth/email/send",
    emailVerifyCode: "/api/customer/auth/email/verify-code",
    emailVerifyLink: "/api/v1/customer/auth/verify-email-link",

    mobileSend: "/api/v1/customer/auth/mobile/send",
    mobileVerifyCode: "/api/v1/customer/auth/mobile/verify-code",
    sendEmailVerify:'/api/v1/customer/auth/email/send',

    list: "/api/v1/customer/businesses",
    BusinessCreate: "/api/v1/customer/businesses/store",
    showBussines:"/api/v1/customer/businesses/show"
  },
  business: {
    update: (id: number | string) => `/api/customer/businesses/update/${id}`,
  },

  cookies: {
    set: "/api/set-cookie",
    get: "/api/get-cookie",
  }
}
