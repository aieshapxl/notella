import React, { useContext } from "react";
import { Mail, Lock, Heart, Sparkles, AlertCircle } from "lucide-react";
import { MyWebsite } from "../context/MyContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLogin, setIsAuthenticated }) => {
  const navigate = useNavigate()
  const { users, setCurrentUser } = useContext(MyWebsite);

  let {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({ mode: "onChange" });

  const loginFormSubmit = (data) => {
    const loggedInUser = users.find((user) => 
    user.email === data.email && user.password === data.password
    )

    if (loggedInUser) {
      console.log("login successful", loggedInUser)
      setCurrentUser(loggedInUser)
      setIsAuthenticated(true)
    }
    else {
      console.log("invalid email or password")
    }
    navigate("/notes")
  };

  return (
    <div className="min-h-screen bg-[#fffaf6] flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-5xl rounded-4xl border border-[#f5e8ec] bg-white p-7 shadow-[0_15px_50px_rgba(190,140,160,0.12)] sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14">
          {/* left column */}
          <div className="relative flex flex-col justify-center md:min-h-[390px]">
            <div className="absolute right-4 top-2 text-[#e99ab5]">
              <Sparkles size={24} />
            </div>

            <div className="mb-6 flex items-center gap-2">
              <Heart size={20} className="fill-[#e99ab5] text-[#e99ab5]" />
              <span className="text-sm font-semibold tracking-wide text-[#b98b9e]">
                a little corner of the internet
              </span>
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight text-[#51434e]">
              notella<span className="text-[#e99ab5]">.</span>
            </h1>

            <p className="mt-5 max-w-xs text-base leading-7 text-[#9a8490]">
              your thoughts deserve a pretty little place to stay.
            </p>

            <div className="mt-8 w-fit rounded-2xl bg-[#fff4f7] px-5 py-4">
              <p className="text-sm font-medium text-[#b17d94]">
                ✿ pick up where you left off.
              </p>
            </div>

            <div className="mt-8 flex gap-2">
              <span className="h-2 w-8 rounded-full bg-[#e99ab5]" />
              <span className="h-2 w-2 rounded-full bg-[#eee0f4]" />
              <span className="h-2 w-2 rounded-full bg-[#eee0f4]" />
            </div>
          </div>

          {/* right column */}
          <div>
            <div className="mb-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d69ab0]">
                welcome back
              </p>

              <h2 className="text-2xl font-bold text-[#51434e]">
                log in to notella
              </h2>

              <p className="mt-2 text-sm text-[#a28e99]">
                your little thoughts missed you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(loginFormSubmit)}
              className="space-y-5"
            >
              {/* email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                  email address
                </label>

                <div
                  className={`flex h-12 items-center gap-3 rounded-xl border bg-[#fffafc] px-4 transition-all focus-within:border-[#e99ab5] ${
                    errors.email
                      ? "border-rose-300 bg-rose-50/40"
                      : "border-[#f0e5e9]"
                  }`}
                >
                  <Mail
                    size={17}
                    className={
                      errors.email ? "text-rose-400" : "text-[#c69aaa]"
                    }
                  />

                  <input
                    {...register("email", {
                      required: "Email address is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-[#51434e] outline-none placeholder:text-[#c3afb9]"
                  />
                </div>

                {errors.email && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-500">
                    <AlertCircle size={13} />
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                  password
                </label>

                <div
                  className={`flex h-12 items-center gap-3 rounded-xl border bg-[#fffafc] px-4 transition-all focus-within:border-[#e99ab5] ${
                    errors.password
                      ? "border-rose-300 bg-rose-50/40"
                      : "border-[#f0e5e9]"
                  }`}
                >
                  <Lock
                    size={17}
                    className={
                      errors.password ? "text-rose-400" : "text-[#c69aaa]"
                    }
                  />

                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must contain at least 8 characters",
                      },
                    })}
                    type="password"
                    placeholder="enter your password"
                    className="w-full bg-transparent text-sm text-[#51434e] outline-none placeholder:text-[#c3afb9]"
                  />
                </div>

                {errors.password && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-500">
                    <AlertCircle size={13} />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* forgot password */}
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs font-semibold text-[#d58ca8] transition-colors hover:text-[#b96e8d]"
                >
                  forgot password?
                </button>
              </div>

              {/* submit */}
              <button
                type="submit"
                className="h-12 w-full rounded-xl bg-[#e99ab5] text-sm font-bold text-white shadow-md shadow-[#e99ab5]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dc88a7] hover:shadow-lg"
              >
                log in <span className="ml-1">♡</span>
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[#a28e99]">
              don't have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin((prev) => !prev)}
                className="font-bold text-[#d58ca8] transition-colors hover:text-[#b96e8d]"
              >
                sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
