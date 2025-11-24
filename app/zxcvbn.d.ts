declare global {
	interface Window {
		zxcvbn: (password: string) => {
			score: number;
			guesses: number;
			guesses_log10: number;
			feedback: {
				warning?: string;
				suggestions?: string[];
			};
		};
	}
}

export {};
