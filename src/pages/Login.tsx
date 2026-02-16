import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/store/authStore"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Lock, Loader2 } from "lucide-react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { authService } from "@/services/authService"

// Assets
import backgroundDetail from "@/assets/background.jpg"
import bannerLogo from "@/assets/Group_9.svg"
import loginIcon from "@/assets/loginIcon.jpg"

const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function Login() {
    const navigate = useNavigate()
    const { login, setLoading, setError, loading, error } = useAuthStore()
    const [currentSlide, setCurrentSlide] = useState(0)

    const slides = [
        {
            title: "Extensive longitudinal data for",
            highlight: "16K+ patients"
        },
        {
            title: "Advanced Analytics for",
            highlight: "Better Insights"
        },
        {
            title: "Secure and Reliable",
            highlight: "Platform"
        }
    ]

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    })

    const onSubmit = async (data: LoginFormValues) => {
        setLoading(true)
        setError(null)

        try {
            const response = await authService.login(data.username, data.password)

            login(
                response.code || "200",
                response.data?.accessToken,
                response.data?.user || { username: data.username }
            )

            navigate("/dashboard")
        } catch (err: any) {
            console.error(err)
            setError(err.response?.data?.message || err.message || "Login failed")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-no-repeat bg-center"
            style={{ backgroundImage: `url(${backgroundDetail})`, backgroundSize: '100% 100%' }}>

            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-blue-900/40"></div>

            {/* Top Left Logo */}
            <div className="absolute left-8 top-8 z-10 hidden md:block">
                <img src={bannerLogo} alt="4baseCare Logo" className="h-[70px] w-auto " />
            </div>

            <div className="container relative z-10 mx-auto grid h-full grid-cols-1 items-center gap-8 px-4 lg:grid-cols-2">

                {/* Left Content - Carousel */}
                <div className="hidden flex-col justify-center text-white lg:flex">
                    <h1 className="mb-6 text-5xl font-bold leading-tight transition-all duration-500 ease-in-out">
                        {slides[currentSlide].title} <br />
                        <span className="text-yellow-400">{slides[currentSlide].highlight}</span>
                    </h1>

                    <div className="mt-4 flex gap-2">
                        {slides.map((_, index) => (
                            <div
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide
                                    ? "w-10 bg-yellow-400"
                                    : "w-2 bg-white/50 hover:bg-white/80"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Content - Login Card */}
                <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-2xl">
                        <div className="mb-4 text-center">
                            <div className="flex items-center justify-center gap-2 text-2xl font-bold text-[#0A7BCF]">
                                <img src={loginIcon} alt="" className="w-[50px] h-[50px] mr-[-10px]" /><span style={{ width: '3px', height: '40px', backgroundColor: '#424243', borderRadius: '50px', borderTopLeftRadius: '50px', borderBottomLeftRadius: '50px' }} /><span style={{ lineHeight: "0.8", display: "inline-block", textAlign: 'left', fontWeight: 900 }}>
                                    Onco
                                    <br />
                                    Bench <span style={{ color: "#C946CF", fontSize: "29px", fontWeight: "bold", }}>360</span>
                                </span>
                            </div>
                            <p className="mt-4 text-sm font-medium text-left text-[#00629D]" style={{ fontWeight: 700 }}>Log in to your account</p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {error && (
                                <div className="rounded bg-red-100 p-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <Input
                                            type="text"
                                            // placeholder="Username / Email"
                                            className={`h-12 border-gray-200 bg-gray-50 pl-10 text-base rounded-full ${errors.username ? "border-red-500" : ""}`}
                                            {...register("username")}
                                        />
                                    </div>
                                    {errors.username && (
                                        <p className="text-xs text-red-500">{errors.username.message}</p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <Input
                                            type="password"
                                            // placeholder="Password"
                                            className={`h-12 border-gray-200 bg-gray-50 pl-10 text-base rounded-full ${errors.password ? "border-red-500" : ""}`}
                                            {...register("password")}
                                        />
                                    </div>
                                    {errors.password && (
                                        <p className="text-xs text-red-500">{errors.password.message}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <a href="#" className="text-xs font-medium text-[#00629D]  hover:text-blue-500" style={{ fontWeight: 500 }}>
                                    Forgot Password?
                                </a>
                            </div>

                            <Button
                                type="submit"
                                className="h-12 w-full bg-gradient-to-r from-[#0A7BCF] to-[#C946CF] text-lg font-medium transition-all rounded-full hover:from-blue-700 hover:to-purple-700 hover:shadow-lg"
                                disabled={loading}
                            >
                                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Log In"}
                            </Button>
                        </form>

                        <div className="mt-5 text-center text-md text-gray-500">
                            Don't have an account?{" "}
                            <a href="#" className="font-semibold text-blue-600 hover:text-blue-500">
                                Sign Up
                            </a>
                        </div>

                        <div className="mt-8 flex justify-center gap-14 text-xs text-gray-500">
                            <a href="#" className="hover:text-gray-600">Terms & Conditions</a>
                            <a href="#" className="hover:text-gray-600">Privacy</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
