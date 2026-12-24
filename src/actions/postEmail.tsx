"use server";

import { z } from "zod";

const emailSchema = z.object({
	name: z
		.string("Nome é obrigatório")
		.trim()
		.min(1, "Nome é obrigatório")
		.max(100, "Nome muito longo"),
	email: z.email("E-mail inválido").max(254, "E-mail inválido"),
	message: z
		.string("Mensagem é obrigatória")
		.trim()
		.min(1, "Mensagem é obrigatória")
		.max(500, "Mensagem muito longa"),
});

const SEND_ERROR =
	"Não foi possível enviar a mensagem agora. Tente de novo ou escreva direto para o meu e-mail.";

export async function postEmail(formData: FormData) {
	// Só um robô preenche este campo. Responder sucesso evita que ele tente de outra forma.
	if (formData.get("website")) {
		return { ok: true, message: "Mensagem enviada." };
	}

	const data = {
		name: formData.get("name"),
		email: formData.get("email"),
		message: formData.get("message"),
	};

	try {
		const parsedData = emailSchema.parse(data);

		const body = {
			service_id: process.env.SERVICE_ID,
			template_id: process.env.TEMPLATE_ID,
			user_id: process.env.USER_ID,
			accessToken: process.env.ACCESS_TOKEN,
			template_params: {
				name: parsedData.name,
				message: parsedData.message,
				email: parsedData.email,
			},
		};

		const response = await fetch(
			"https://api.emailjs.com/api/v1.0/email/send",
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(body),
				signal: AbortSignal.timeout(10_000),
			},
		);

		if (!response.ok) {
			throw new Error(`EmailJS respondeu ${response.status}`);
		}

		return { ok: true, message: "Mensagem enviada." };
	} catch (error) {
		if (error instanceof z.ZodError) {
			return {
				ok: false,
				message: error.issues[0].message,
			};
		}
		console.error("Falha no envio do formulário de contato:", error);
		return { ok: false, message: SEND_ERROR };
	}
}
