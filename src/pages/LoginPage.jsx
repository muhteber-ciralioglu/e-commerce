
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../store/actions/clientActions";

export default function LoginPage() {
    const dispatch = useDispatch();
    const history = useHistory();
    const location = useLocation();

    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
            rememberMe: false,
        },
    });

    const onSubmit = async (data) => {
        setIsLoading(true);

        try {
            await dispatch(loginUser(data));

            toast.success("Giriş başarılı!");

            const from = location.state?.from;

            const destination =
                from && from.pathname !== "/login"
                    ? {
                        pathname: from.pathname,
                        search: from.search || "",
                        hash: from.hash || "",
                    }
                    : "/";

            history.replace(destination);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Email veya şifre hatalı!"
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-12 p-6">
            <h2 className="text-2xl font-bold mb-6">
                Login
            </h2>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4"
            >
                <div>
                    <label>Email</label>

                    <input
                        type="email"
                        className="border p-2 w-full"
                        {...register("email", {
                            required: "Email zorunludur",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Geçerli bir email giriniz",
                            },
                        })}
                    />

                    {errors.email && (
                        <p className="text-red-500">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div>
                    <label>Password</label>

                    <input
                        type="password"
                        className="border p-2 w-full"
                        {...register("password")}
                    />
                </div>

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        {...register("rememberMe")}
                    />
                    Remember Me
                </label>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-blue-600 text-white p-3 rounded disabled:opacity-50"
                >
                    {isLoading ? "Giriş yapılıyor..." : "Login"}
                </button>
            </form>
        </div>
    );
}
