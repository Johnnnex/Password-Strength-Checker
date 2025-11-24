/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useState, useEffect } from 'react';
import { Eye, EyeOff, Shield, Zap } from 'lucide-react';
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
	weight: ['300', '400', '500', '600', '700'],
});

const PasswordStrengthChecker = () => {
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [result, setResult] = useState<ReturnType<typeof window.zxcvbn> | null>(
		null
	);
	const [zxcvbnLoaded, setZxcvbnLoaded] = useState(false);

	useEffect(() => {
		if (typeof window.zxcvbn === 'function') {
			setZxcvbnLoaded(true);
			return;
		}

		const existingScript = document.querySelector('script[src*="zxcvbn"]');
		if (existingScript) {
			existingScript.addEventListener('load', () => setZxcvbnLoaded(true));
			return;
		}

		const script = document.createElement('script');
		script.src = 'https://cdnjs.cloudflare.com/ajax/libs/zxcvbn/4.4.2/zxcvbn.js';
		script.async = true;
		script.onload = () => setZxcvbnLoaded(true);
		document.head.appendChild(script);

		return () => {
			script.onload = null;
		};
	}, []);

	useEffect(() => {
		if (!password || !zxcvbnLoaded) {
			setResult(null);
			return;
		}

		const timer = setTimeout(() => {
			if (typeof window.zxcvbn === 'function') {
				const analysis = window.zxcvbn(password);
				setResult(analysis);
			}
		}, 300);

		return () => clearTimeout(timer);
	}, [password, zxcvbnLoaded]);

	const getStrengthLabel = (score: number): string => {
		const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
		return labels[score] || 'Unknown';
	};

	const getStrengthColor = (score: number): string => {
		const colors = [
			'text-red-600 bg-red-50',
			'text-orange-600 bg-orange-50',
			'text-yellow-600 bg-yellow-50',
			'text-green-600 bg-green-50',
			'text-emerald-600 bg-emerald-50',
		];
		return colors[score] || 'text-gray-600 bg-gray-50';
	};

	const getBarColor = (score: number): string => {
		const colors = [
			'bg-red-500',
			'bg-orange-500',
			'bg-yellow-500',
			'bg-green-500',
			'bg-emerald-500',
		];
		return colors[score] || 'bg-gray-300';
	};

	const formatTime = (seconds: number): string => {
		if (seconds < 1) return 'instant';
		if (seconds < 60) return `${Math.round(seconds)} seconds`;
		if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
		if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
		if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`;
		if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`;

		const years = seconds / 31536000;
		if (years < 1000) return `${Math.round(years)} years`;
		if (years < 1000000) return `${(years / 1000).toFixed(1)}k years`;
		if (years < 1000000000) return `${(years / 1000000).toFixed(1)}M years`;
		return `${(years / 1000000000).toFixed(1)}B years`;
	};

	const formatNumber = (num: number): string => {
		if (num < 1000) return num.toFixed(0);
		if (num < 1000000) return `${(num / 1000).toFixed(2)}k`;
		if (num < 1000000000) return `${(num / 1000000).toFixed(2)}M`;
		if (num < 1000000000000) return `${(num / 1000000000).toFixed(2)}B`;
		return `${(num / 1000000000000).toFixed(2)}T`;
	};

	const attackScenarios = [
		{ name: 'Online (throttled)', speed: 10 },
		{ name: 'Online (unthrottled)', speed: 1000 },
		{ name: 'Offline CPU', speed: 10000000 },
		{ name: 'Offline GPU (single rig)', speed: 10000000000 },
		{ name: 'Massive cluster/ASICs', speed: 1000000000000 },
	];

	return (
		<section
			className={`min-h-screen ${spaceGrotesk?.className} bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-3 sm:p-4`}
		>
			<div className='w-full max-w-2xl'>
				<div className='bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8'>
					<div className='flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8'>
						<Shield className='w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-purple-600' />
						<h1 className='text-lg sm:text-xl md:text-3xl font-bold text-gray-800'>
							Password Strength Checker
						</h1>
					</div>

					<div className='space-y-5 sm:space-y-6'>
						<div className='relative'>
							<input
								type={showPassword ? 'text' : 'password'}
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder='Enter your password...'
								className='w-full px-3 sm:px-4 py-2 text-black sm:py-3 pr-10 sm:pr-12 border border-gray-300 rounded-lg focus:border-purple-500 focus:ring-1 sm:focus:ring-2 focus:ring-purple-200 outline-none transition-all text-sm sm:text-base md:text-lg'
							/>
							<button
								onClick={() => setShowPassword(!showPassword)}
								className='absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors'
								aria-label={showPassword ? 'Hide password' : 'Show password'}
							>
								{showPassword ? (
									<EyeOff className='w-4 h-4 sm:w-4.5 sm:h-4.5' />
								) : (
									<Eye className='w-4 h-4 sm:w-4.5 sm:h-4.5' />
								)}
							</button>
						</div>

						{password && result && (
							<div className='space-y-4 sm:space-y-5'>
								<div className='space-y-2 sm:space-y-3'>
									<div className='flex justify-between items-center'>
										<span className='text-xs sm:text-sm font-medium text-gray-600'>
											Strength
										</span>
										<span
											className={`text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 rounded-full ${getStrengthColor(
												result.score
											)}`}
										>
											{getStrengthLabel(result.score)}
										</span>
									</div>
									<div className='h-2 bg-gray-200 rounded-full overflow-hidden'>
										<div
											className={`h-full ${getBarColor(
												result.score
											)} transition-all duration-500`}
											style={{ width: `${((result.score + 1) / 5) * 100}%` }}
										/>
									</div>
								</div>

								<div className='grid grid-cols-2 gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg'>
									<div>
										<div className='text-xs text-gray-500 mb-1'>Entropy</div>
										<div className='text-base sm:text-lg md:text-xl font-bold text-gray-800'>
											{result.guesses_log10
												? (result.guesses_log10 * 3.32).toFixed(1)
												: '0'}{' '}
											<span className='text-xs sm:text-sm'>bits</span>
										</div>
									</div>
									<div>
										<div className='text-xs text-gray-500 mb-1'>Guesses</div>
										<div className='text-base sm:text-lg md:text-xl font-bold text-gray-800'>
											{formatNumber(result.guesses)}
										</div>
									</div>
								</div>

								<div className='space-y-2 sm:space-y-3'>
									<div className='flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700'>
										<Zap
											size={14}
											className='text-purple-600 shrink-0'
										/>
										Attacker Scenarios
									</div>
									<div className='overflow-x-auto rounded-lg border border-gray-200'>
										<table className='w-full text-xs sm:text-sm'>
											<thead className='bg-gray-50'>
												<tr>
													<th className='px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left font-semibold text-gray-700'>
														Scenario
													</th>
													<th className='px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-right font-semibold text-gray-700 whitespace-nowrap'>
														Speed
													</th>
													<th className='px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-right font-semibold text-gray-700 whitespace-nowrap'>
														Time
													</th>
												</tr>
											</thead>
											<tbody className='divide-y divide-gray-200'>
												{attackScenarios.map((scenario, idx) => {
													const timeSeconds = result.guesses / scenario.speed / 2;
													return (
														<tr
															key={idx}
															className='hover:bg-gray-50'
														>
															<td className='px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-gray-800'>
																<span className='truncate inline-block'>{scenario.name}</span>
															</td>
															<td className='px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-right text-gray-600 whitespace-nowrap'>
																{formatNumber(scenario.speed)}/s
															</td>
															<td className='px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-right font-medium text-gray-800 whitespace-nowrap'>
																{formatTime(timeSeconds)}
															</td>
														</tr>
													);
												})}
											</tbody>
										</table>
									</div>
								</div>

								{result.feedback && result.feedback.warning && (
									<div className='p-3 sm:p-4 bg-amber-50 border border-amber-200 rounded-lg'>
										<div className='text-xs sm:text-sm font-medium text-amber-800'>
											⚠️ {result.feedback.warning}
										</div>
										{result.feedback.suggestions &&
											result.feedback.suggestions.length > 0 && (
												<ul className='mt-2 text-xs text-amber-700 list-disc list-inside space-y-0.5 sm:space-y-1'>
													{result.feedback.suggestions.map((s, i) => (
														<li key={i}>{s}</li>
													))}
												</ul>
											)}
									</div>
								)}
							</div>
						)}

						<div className='text-xs text-gray-500 text-center pt-3 sm:pt-4 border-t'>
							Using zxcvbn loaded from CDN. Passwords never leave your browser.
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default PasswordStrengthChecker;
