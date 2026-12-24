"use client";
import { postEmail } from "@/actions/postEmail";
import { type FormEvent, useState } from "react";
import Icon from "./Icon";

const PostEmailForm = () => {
	const [isLoading, setIsLoading] = useState(false);
	const [result, setResult] = useState<{ ok: boolean; message: string }>();

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (isLoading) return;
		const form = event.currentTarget;
		setIsLoading(true);
		setResult(undefined);
		try {
			const response = await postEmail(new FormData(form));
			setResult(response);
			if (response.ok) form.reset();
		} catch {
			setResult({
				ok: false,
				message: "Sem conexão com o servidor. Tente de novo em instantes.",
			});
		} finally {
			setIsLoading(false);
		}
	}

	return (
		<form
			onSubmit={handleSubmit}
			data-reveal=""
			className="flex flex-col gap-5 rounded-ds border border-line bg-surface p-5 md:p-8"
		>
			<div className="flex flex-col gap-2">
				<label htmlFor="name" className="label text-muted">
					Nome
				</label>
				<input
					id="name"
					name="name"
					type="text"
					autoComplete="name"
					maxLength={100}
					required
					className="field"
				/>
			</div>

			<div className="flex flex-col gap-2">
				<label htmlFor="email" className="label text-muted">
					E-mail
				</label>
				<input
					id="email"
					name="email"
					type="email"
					autoComplete="email"
					required
					className="field"
				/>
			</div>

			<div className="flex flex-col gap-2">
				<label htmlFor="message" className="label text-muted">
					Mensagem
				</label>
				<textarea
					id="message"
					name="message"
					rows={5}
					maxLength={500}
					required
					className="field min-h-[140px] resize-y"
				/>
			</div>

			{/* Armadilha para robôs. Fica fora da tela, e não com display: none, porque muitos ignoram campos ocultos assim. */}
			<div aria-hidden="true" className="absolute -left-[9999px]">
				<label htmlFor="website">Não preencha</label>
				<input
					id="website"
					name="website"
					type="text"
					tabIndex={-1}
					autoComplete="off"
				/>
			</div>

			<button
				type="submit"
				disabled={isLoading}
				className="btn btn-primary self-start"
			>
				{isLoading ? "Enviando..." : "Enviar mensagem"}
				<Icon name="arrow" />
			</button>

			<div role="status">
				{result && (
					<p
						className={`flex gap-2 ${result.ok ? "text-success" : "text-danger"}`}
					>
						<span className="pt-0.5">
							<Icon name={result.ok ? "check" : "alert"} />
						</span>
						{result.message}
					</p>
				)}
			</div>
		</form>
	);
};

export default PostEmailForm;
