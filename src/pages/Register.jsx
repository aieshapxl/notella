import React, { useContext } from "react";
import { Mail, Lock, UserRound, Heart, Sparkles, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { MyWebsite } from "../context/MyContext";

const Register = ({ setIsLogin }) => {
  const {setUsers} = useContext(MyWebsite)

  let { handleSubmit, register, formState: { errors }, reset, watch } = useForm({ mode: "onChange" })
  
  const formSubmit = (data) => {
    setUsers((prev) => [...prev, data])
    console.log(data)
    reset()
    setIsLogin((prev) => !prev)
  }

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
                ✿ write it down, make it yours.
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
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#d69ab0]">
                let's get started
              </p>

              <h2 className="text-2xl font-bold text-[#51434e]">
                create your account
              </h2>

              <p className="mt-2 text-sm text-[#a28e99]">
                a few little details and you're in!
              </p>
            </div>

            <form
              onSubmit={handleSubmit(formSubmit)}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {/* full name */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                  full name
                </label>

                <div
                  className={`flex h-11 items-center gap-3 rounded-xl border bg-[#fffafc] px-4 transition-all focus-within:border-[#e99ab5] ${
                    errors.name
                      ? "border-rose-300 bg-rose-50/40"
                      : "border-[#f0e5e9]"
                  }`}
                >
                  <UserRound
                    size={17}
                    className={errors.name ? "text-rose-400" : "text-[#c69aaa]"}
                  />

                  <input
                    {...register("name", {
                      required: "Name is required",
                      pattern: {
                        value: /^[a-zA-Z]+(?:[ '-][a-zA-Z]+)*$/,
                        message: "Please enter a valid name",
                      },
                    })}
                    type="text"
                    placeholder="your name"
                    className="w-full bg-transparent text-sm text-[#51434e] outline-none placeholder:text-[#c3afb9]"
                  />
                </div>

                {errors.name && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-500">
                    <AlertCircle size={13} />
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* email */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                  email address
                </label>

                <div
                  className={`flex h-11 items-center gap-3 rounded-xl border bg-[#fffafc] px-4 transition-all focus-within:border-[#e99ab5] ${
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
                  className={`flex h-11 items-center gap-2 rounded-xl border bg-[#fffafc] px-3 transition-all focus-within:border-[#e99ab5] ${
                    errors.password
                      ? "border-rose-300 bg-rose-50/40"
                      : "border-[#f0e5e9]"
                  }`}
                >
                  <Lock
                    size={16}
                    className={`shrink-0 ${errors.password ? "text-rose-400" : "text-[#c69aaa]"}`}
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
                    placeholder="password"
                    className="min-w-0 w-full bg-transparent text-sm text-[#51434e] outline-none placeholder:text-[#c3afb9]"
                  />
                </div>

                {errors.password && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-500">
                    <AlertCircle size={13} />
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* confirm password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#6d5965]">
                  confirm password
                </label>

                <div
                  className={`flex h-11 items-center gap-2 rounded-xl border bg-[#fffafc] px-3 transition-all focus-within:border-[#e99ab5] ${
                    errors.confirmPassword
                      ? "border-rose-300 bg-rose-50/40"
                      : "border-[#f0e5e9]"
                  }`}
                >
                  <Lock
                    size={16}
                    className={`shrink-0 ${errors.confirmPassword ? "text-rose-400" : "text-[#c69aaa]"}`}
                  />

                  <input
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === watch("password") || "Passwords do not match",
                    })}
                    type="password"
                    placeholder="confirm password"
                    className="min-w-0 w-full bg-transparent text-sm text-[#51434e] outline-none placeholder:text-[#c3afb9]"
                  />
                </div>

                {errors.confirmPassword && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-500">
                    <AlertCircle size={13} />
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* submit */}
              <button
                type="submit"
                className="sm:col-span-2 mt-2 h-12 rounded-xl bg-[#e99ab5] text-sm font-bold text-white shadow-md shadow-[#e99ab5]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#dc88a7] hover:shadow-lg"
              >
                create account <span className="ml-1">♡</span>
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-[#a28e99]">
              already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin((prev) => !prev)}
                className="font-bold text-[#d58ca8] transition-colors hover:text-[#b96e8d]"
              >
                log in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
