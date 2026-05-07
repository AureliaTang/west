import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const requestSchema = z.object({
    customerName: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Enter a valid email"),
    category: z.string().min(1, "Select a category"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export type RequestFormData = z.infer<typeof requestSchema>;

type Props = {
    onSubmitRequest: (data: RequestFormData) => Promise<void>;
};

export function RequestForm({ onSubmitRequest }: Props) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<RequestFormData>({
        resolver: zodResolver(requestSchema),
    });

    async function onSubmit(data: RequestFormData) {
        await onSubmitRequest(data);
        reset();
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="form">
            <h2>Create Support Request</h2>

            <label>
                Customer name
                <input placeholder="Customer name" {...register("customerName")} />
            </label>
            <p className="error">{errors.customerName?.message}</p>

            <label>
                Email
                <input placeholder="Email" {...register("email")} />
            </label>
            <p className="error">{errors.email?.message}</p>

            <label>
                Category
                <select {...register("category")}>
                    <option value="">Select category</option>
                    <option value="Login">Login</option>
                    <option value="Payments">Payments</option>
                    <option value="Account">Account</option>
                    <option value="Card Issue">Card Issue</option>
                </select>
            </label>
            <p className="error">{errors.category?.message}</p>

            <label>
                Message
                <textarea placeholder="Describe the issue" {...register("message")} />
            </label>
            <p className="error">{errors.message?.message}</p>

            <button disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit request"}
            </button>
        </form>
    );
}