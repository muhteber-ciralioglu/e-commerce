import { useForm } from "react-hook-form";
import { useEffect,useState } from "react";
import {useHistory} from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { fetchRoles } from "../store/actions/clientActions";

function SignupPage(){

    const { register,
            handleSubmit,
            watch,
            setValue,
            formState: {errors}, 
        } = useForm({shouldUnregister:true,}); 
    
    const roles = useSelector((state)=> state.client.roles);

    const history = useHistory();
    const [roleError, setRoleError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [signupError, setSignupError] = useState("");
    const password = watch("password");
    const selectedRoleId = watch("role_id");
    const isStore = roles.some((role)=> role.id === Number(selectedRoleId) && role.code === "store");

    const dispatch = useDispatch();

   
    
    useEffect(()=>{
        if(roles.length === 0){
            dispatch(fetchRoles()).catch((error)=>{
                console.error("Roller alınamadı: ", error);
                setRoleError("Roles could not be loaded");
            });
        }
    },[dispatch,roles.length]);


    useEffect(()=> {
        const customer = roles.find((role)=> role.code?.toLowerCase()==="customer");

        if(customer){
            setValue("role_id",String(customer.id));
            setRoleError("");
        }
    },[roles,setValue]);





    const onSubmit = async (data)=> {
        setIsLoading(true);
        setSignupError("");

        try{
            const selectedRole = roles.find((role)=> role.id === Number(data.role_id));
        
         const payload = {
            name: data.name,
            email: data.email,
            password: data.password,
            role_id: Number(data.role_id),
        };

        if(selectedRole?.code?.toLowerCase()=== "store"){
            payload.store = {
                name: data.store.name,
                phone: data.store.phone,
                tax_no: data.store.tax_no,
                bank_account: data.store.bank_account.replace(/\s/g, "").toUpperCase(),
            };
        }
        console.log("Backend'e gönderilen payload: ", {
            ...payload, 
            password: "[gizlendi]",
        });
        const response = await axiosInstance.post("/signup", payload);
        console.log("Kayıt başarılı: ", response.data);
        alert("You need to click link in email to active your account");
        history.push("/HomePage");

        }catch(error){
            console.error("Kayıt hatası:", error);

            console.log("HTTP Status:", error.response?.status);
            console.log("Backend cevabı:", error.response?.data);
            console.log("Content-Type:", error.config?.headers?.["Content-Type"]);
            console.log("Gönderilen veri:", error.config?.data);

            setSignupError("Registration failed. Please try again.");
            
        } finally{
            setIsLoading(false);
        }
       
    };


    return(
        <div className="max-w-md mx-auto mt-10 p-6">
            <h1 className="text-2xl font-bold mb-6">
                Sign Up
            </h1>

            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-4">
                    <label>Name</label>
                    <input 
                    type="text"
                    className="border p-2 w-full"
                    {...register("name", {
                        required: "Name is required",
                        minLength: {
                            value:3,
                            message: "Name must be at least 3 chracters",

                        },
                    })}/>
                    {errors.name && (
                        <p className="text-red-500">{errors.name.message}</p>
                    )}
                </div>

                <div className="mt-4">
                    <label>Email</label>
                    <input 
                    type="email"
                    className="border p-2 w-full"
                    {...register("email",{
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address",
                        },
                    })}/>

                    {errors.email && (<p className="text-red-500">{errors.email.message}</p>)}
                </div>
               
               <div className="mt-4">
                <label>Password</label>
                <input 
                type="password"
                className="border p-2 w-full"
                {...register("password", {
                    required: "Password is required",
                    pattern:{
                         value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
                         message: "Password must contain at least 8 characters, uppercase, lowercase, number and special character",
                    }
                })}/>

                {errors.password && (<p className="text-red-500">{errors.password.message}</p>)}

               </div>

               <div className="mt-4">
                <label>Confirm Password</label>
                <input 
                type="password"
                className="border p-2 w-full"
                {...register("confirmPassword",{
                    required: "Please confirm your password",
                    validate: (value) =>value === password ||  "Passwords do not match",
                })}/>

                {errors.confirmPassword && (<p className="text-red-500">{errors.confirmPassword.message}</p>)}
               </div>
                <div className="mb-4">
                    <label>Role</label>
                    <select className="border p-2 w-full"
                    {...register("role_id", {
                        required: "Please select a role",
                    })}>
                        <option value="">Select a role</option>
                        {roles.map((role)=>(
                            <option key={role.id} value={role.id}>{role.code}</option>
                        ))}

                    </select>
                    {errors.role_id && (<p className="text-red-500">{errors.role_id.message}</p>)}
                    {roleError && (<p className="text-red-500">{roleError}</p>)}
                    {isStore && (
                        <div>
                            <div>
                                <label>Store Name</label>
                                <input 
                                type="text"
                                className="border p-2 w-full"
                                {...register("store.name",{
                                    required: "Store name is required",
                                    minLength:{
                                        value:3,
                                        message: "Store name must be at least 3 characters",
                                    },
                                })}/>
                                {errors.store?.name && (<p className="text-red-500">{errors.store.name.message}</p>)}
                                <label>Store Phone</label>
                                <input 
                                type="tel"
                                className="border p-2 w-full"
                                placeholder="+90 555 123 45 67"
                                {...register("store.phone",{
                                    required: "Store phone is required",
                                    pattern: {
                                        value: /^(\+90|0)?5\d{9}$/,
                                        message: "Enter a valid Turkish mobile number",
                                    },
                                })}/>
                                {errors.store?.phone && (<p className="text-red-500">{errors.store.phone.message}</p>)}
                            </div>
                            <div>
                                <label>Tax Number</label>
                                <input 
                                type="text"
                                className="border p-2 w-full"
                                placeholder="T1234V123456"
                                {...register("store.tax_no",{
                                    required: "Tax number is required",
                                    pattern:{
                                        value: /^T\d{4}V\d{6}$/,
                                        message: "Tax number must match TXXXXVXXXXXX", 
                                    },
                                })}/>
                                {errors.store?.tax_no && (<p className="text-red-500">{errors.store.tax_no.message}</p>)}
                            </div>
                            <div>
                            <label>Bank Account (IBAN)</label>
                            <input 
                            type="text"
                            className="border p-2 w-full"
                            placeholder="TR..."
                            {...register("store.bank_account",
                                {required: "IBAN is required",
                                    validate: (value)=>{
                                        const iban = value.replace(/\s/g,"").toUpperCase();
                                        if(!/^TR\d{24}$/.test(iban)){
                                            return "Enter a valid Turkish IBAN";
                                        }

                                        const rearranged = iban.slice(4) + iban.slice(0,4);
                                        const numeric = rearranged.replace(/[A-Z]/g, (letter) =>
                                                        String(letter.charCodeAt(0) - 55));
                                        let remainder = 0;
                                        for(const digit of numeric){
                                            remainder = (remainder*10 + Number(digit))%97;
                                        }
                                        return remainder === 1 || "Invalid IBAN checksum";
                                    },
                                }
                            )}/>
                            {errors.store?.bank_account && (<p className="text-red-500">{errors.store.bank_account.message}</p>)}
                        </div>
                    </div>
                    )}

                    
                    

                </div>
                {signupError && (<p className="text-red-500 mt-4" role="alert">{signupError}</p>)}
                <button
                type="submit"
                disabled={isLoading}
                className="bg-blue-600 text-white px-4 py-2 mt-4">
                    {isLoading && (<span className="inline-block w-5 h-5 shrink-0 border-2 border-white border-t-transparent rounded-full animate-spin"></span>)}
                   {isLoading ? "Signing Up..." : "Sign Up"}
                </button>

            </form>

        </div>
    )
}

export default SignupPage;