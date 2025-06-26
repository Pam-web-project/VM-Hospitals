import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router";
import { Visibility, VisibilityOff } from "@mui/icons-material";

import {
  CONSTANT_LOGIN,
  ERROR_MESSAGES,
} from "@src/components/constants/constants";

const userIdExp = /^[a-zA-Z][a-zA-Z0-9._]{3,19}$/;
const emailExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordExp = /^(?=.*[A-Z])(?=.*\d).+$/;

const validationSchema = Yup.object({
  identifier: Yup.string()
    .required(ERROR_MESSAGES.ENTER_EMAIL_OR_USERNAME)
    .test(
      "is-email-or-username",
      ERROR_MESSAGES.INVALID_EMAIL_OR_USERNAME,
      (value) => emailExp.test(value) || userIdExp.test(value)
    ),
  password: Yup.string()
    .required(ERROR_MESSAGES.ENTER_PASSWORD)
    .matches(passwordExp, ERROR_MESSAGES.INVALID_PASSWORD),
});

function Loginform() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      identifier: "",
      password: "",
    },
    validationSchema,
    onSubmit: () => navigate("/"),
  });

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-white px-4 max-w-[1440px]">
      <div className="w-full max-w-lg rounded-2xl p-8 sm:p-10 shadow-lg bg-white/30 backdrop-blur-lg border border-white/40">
        <h1 className="text-3xl font-extrabold text-center text-secondary-purple mb-8">
          {CONSTANT_LOGIN.SIGN_IN_TO_YOUR_ACCOUNT}
        </h1>

        <form className="space-y-2" onSubmit={formik.handleSubmit}>
          <div>
            <label
              htmlFor="identifier"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              {CONSTANT_LOGIN.EMAIL_OR_USERNAME}
            </label>
            <input
              type="text"
              id="identifier"
              name="identifier"
              placeholder={CONSTANT_LOGIN.EMAIL_OR_PASSWORD_PLACEHOLDER}
              className={`w-full p-3 rounded-lg bg-white/80 text-gray-800 placeholder-gray-500 border ${
                formik.touched.identifier && formik.errors.identifier
                  ? "border-red-500"
                  : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-secondary-purple`}
              value={formik.values.identifier}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <p className="text-red-600 text-sm mt-1 min-h-[1.25rem]">
              {formik.touched.identifier && formik.errors.identifier
                ? formik.errors.identifier
                : "\u00A0"}
            </p>
          </div>

          <div className="relative">
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-700"
            >
              {CONSTANT_LOGIN.PASSWORD}
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder={CONSTANT_LOGIN.PASSWORD_PLACEHOLDER}
              className={`w-full p-3 pr-12 rounded-lg bg-white/80 text-gray-800 placeholder-gray-500 border ${
                formik.touched.password && formik.errors.password
                  ? "border-red-500"
                  : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-secondary-purple`}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <div
              className="absolute right-3 top-[42px] cursor-pointer text-secondary-purple"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <VisibilityOff fontSize="small" />
              ) : (
                <Visibility fontSize="small" />
              )}
            </div>
            <p className="text-red-600 text-sm mt-1 min-h-[1.25rem]">
              {formik.touched.password && formik.errors.password
                ? formik.errors.password
                : "\u00A0"}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-sm text-gray-600">
              <input
                type="checkbox"
                className="accent-secondary-purple h-5 w-5 border-gray-300"
              />
              <span>{CONSTANT_LOGIN.REMEMBER_ME}</span>
            </label>
            <a
              href="#"
              className="text-sm text-secondary-purple hover:underline"
            >
              {CONSTANT_LOGIN.FORGOT_PASSWORD}
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-secondary-purple text-white font-semibold hover:bg-royal-purple transition duration-300 shadow-md hover:shadow-lg"
          >
            {CONSTANT_LOGIN.SIGN_IN}
          </button>

          <p className="text-sm text-center text-gray-700">
            {CONSTANT_LOGIN.DONT_HAVE_AN_ACCOUNT_YET}{" "}
            <span
              onClick={() => navigate("/signup")}
              className="font-medium text-secondary-purple hover:underline cursor-pointer"
            >
              {CONSTANT_LOGIN.SIGNUP}
            </span>
          </p>
        </form>
      </div>
    </section>
  );
}

export default Loginform;
