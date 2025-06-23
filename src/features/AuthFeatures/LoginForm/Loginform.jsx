import { CONSTANT_LOGIN } from "@src/components/constants/constants";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router";
const userIdExp = /^[a-zA-Z][a-zA-Z0-9._]{3,19}$/;
const emailExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordExp = /^(?=.*[A-Z])(?=.*\d).+$/;
const validationSchema = Yup.object({
  identifier: Yup.string()
    .required("Enter your email id or username")
    .test(
      "is-email-or-username",
      "Enter a valid email or username",
      (value) => {
        if (!value) return false;
        return emailExp.test(value) || userIdExp.test(value);
      }
    ),
  password: Yup.string()
    .required("Enter your password")
    .matches(passwordExp, "Password contain atleast one uppercase and number"),
});
function Loginform() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      identifier: "",
    },
    validationSchema,
    onSubmit: () => navigate("/"),
  });
  return (
    <section className="w-screen h-screen  flex items-center justify-center">
      <div className="w-[90%] max-w-2xl bg-secondary-purple rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-extrabold text-center text-white mb-8">
          {CONSTANT_LOGIN.SIGN_IN_TO_YOUR_ACCOUNT}
        </h1>
        <form className="space-y-6" action="#" onSubmit={formik.handleSubmit}>
          <div>
            <label
              htmlFor="identifier"
              className="block mb-2 text-sm font-semibold text-white"
            >
              {CONSTANT_LOGIN.EMAIL_OR_USERNAME}
            </label>
            <input
              type="identifier"
              id="identifier"
              name="identifier"
              placeholder="Enter email or username"
              className="w-full p-3 rounded-lg border border-light-purple bg-white text-medium-gray placeholder-medium-gray focus:outline-none focus:ring-2 focus:ring-secondary-purple focus:border-secondary-purple"
              value={formik.values.identifier}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              required
            />
            {formik.touched.identifier && formik.errors.identifier && (
              <div className="text-red-700">{formik.errors.identifier}</div>
            )}
          </div>
          <div>
            <label
              htmlFor="password"
              id="password"
              name="password"
              className="block mb-2 text-sm font-semibold text-white"
            >
              {CONSTANT_LOGIN.PASSWORD}
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              className="w-full p-3 rounded-lg border border-light-purple bg-white text-medium-gray placeholder-medium-gray focus:outline-none focus:ring-2 focus:ring-secondary-purple focus:border-secondary-purple"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              required
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-red-700">{formik.errors.password}</div>
            )}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                className="w-5 h-5 border border-light-purple rounded bg-white accent-secondary-purple focus:ring-2 focus:ring-secondary-purple"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-white">
                {CONSTANT_LOGIN.REMEMBER_ME}
              </label>
            </div>
            <a href="#" className="text-sm text-white hover:underline">
              {CONSTANT_LOGIN.FORGOT_PASSWORD}
            </a>
          </div>
          <button
            type="submit"
            className="w-full py-3 px-6 rounded-lg bg-royal-purple text-white font-semibold 
           hover:bg-[#A569BD] hover:shadow-md hover:scale-[1.02]
           focus:outline-none focus:ring-4 focus:ring-[#BB8FCE] 
           transition-all duration-300 ease-in-out"
          >
            {CONSTANT_LOGIN.SIGN_IN}
          </button>
          <p className="text-sm text-center font-light text-white">
            {CONSTANT_LOGIN.DONT_HAVE_AN_ACCOUNT_YET}{" "}
            <a
              onClick={() => navigate("/signup")}
              className="font-semibold hover:underline text-light-purple cursor-pointer"
            >
              {CONSTANT_LOGIN.SIGNUP}
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
export default Loginform;
