# Password Strength Checker -> John

A real-time password strength analyzer built for Cyber Security Week (friend request). This tool helps users understand how secure their passwords actually are by showing entropy calculations, estimated crack times, and realistic attack scenarios.

Built on request for a friend who wanted something educational and practical for their security awareness event :).

## What It Does

Breaks down:

- **Entropy calculation** - Measures the randomness/unpredictability of your password in bits
- **Guess estimation** - How many attempts an attacker would need to crack it
- **Attack scenarios** - Time estimates across 5 different attack methods (Matching with real-world senarios):
  - Online attacks (throttled and unthrottled)
  - Offline CPU cracking
  - GPU-accelerated cracking
  - Massive cluster/ASIC attacks
- **Pattern detection** - Catches dictionary words, keyboard patterns, common substitutions, and predictable sequences
- **Actionable feedback** - Tells you exactly what's weak about your password

## The Math :)

### Entropy = How Hard Is It to Guess?

```
Entropy (bits) = log₂(possible guesses)

- 1 bit = 2 possibilities
- 10 bits = 1,024 possibilities
- 20 bits = 1 million possibilities
- 30 bits = 1 billion possibilities
- 40 bits = 1 trillion possibilities
```

### Character Space

Your password's "sample space" grows based on what you include:

```
lowercase only:     26 chars  → 26^length combinations
+ uppercase:        52 chars  → 52^length combinations
+ numbers:          62 chars  → 62^length combinations
+ symbols:          94 chars  → 94^length combinations

Example: 8 characters, all types
94^8 ≈ 6 quadrillion combinations
log₂(6,095,689,385,410,816) ≈ 52.6 bits
```

**But patterns kill entropy.** "Password123!" has high theoretical entropy but terrible real entropy because it's predictable. Cause, obviously!

### Attack Speed Calculation

```
Avg. Crack Time = (Total Guesses ÷ Attacker Speed) ÷ 2

We divide by 2 because on average, attackers find the password halfway through trying all possibilities.
```

### Why zxcvbn?

Unlike naive entropy calculators that just count characters, [zxcvbn](https://github.com/dropbox/zxcvbn) (developed by Dropbox) does intelligent pattern matching:

- Dictionary words (from 30k+ common passwords)
- L33t speak substitutions (p@ssw0rd)
- Keyboard patterns (qwerty, asdfgh)
- Repeated characters (aaaaaa)
- Sequential patterns (abc123)
- Dates and years (1995, 2024)

This gives you **realistic** strength estimates, not just theoretical ones.

## Tech Stack (if you really do care)

- **Next.js 14** (App Router)
- **TypeScript** - Type safety for the win
- **Tailwind CSS** - Styling
- **zxcvbn** (v4.4.2) - Password strength estimation library
- **Lucide React** - Icons

## Setup

```bash
# Clone the repo
git clone <your-repo-url>
cd password-strength-checker

# Install dependencies
npm install
# or
pnpm install

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start testing passwords!

## Privacy

All password analysis happens **entirely in your browser**. No passwords are ever sent to a server or stored anywhere. The zxcvbn library is loaded from a CDN and runs client-side only.


## Educational Value

Perfect for:
- Security awareness training
- Cyber security week demos
- Teaching entropy and information theory
- Understanding real-world password cracking
- Learning about attack vectors

## Learn More

Want to dive deeper into the math? Check out:
- [NIST Password Guidelines](https://pages.nist.gov/800-63-3/sp800-63b.html)
- [zxcvbn: realistic password strength estimation](https://www.usenix.org/conference/usenixsecurity16/technical-sessions/presentation/wheeler)
- [Information Theory (entropy)](https://en.wikipedia.org/wiki/Entropy_(information_theory))

## Credits

- **zxcvbn** by [Dropbox](https://github.com/dropbox/zxcvbn) - The brain behind the password analysis
- **UI/Component** - Built by Claude (Anthropic's AI assistant) on request
- **Concept & Implementation** - Requested by a friend for Cyber Security Week
- **Icons** - [Lucide React](https://lucide.dev/)

## Contributing

This was built as a quick demo for an event, but PRs are welcome if you want to improve it!

Ideas:
- Add more attack scenarios
- Include password generation recommendations
- Add internationalization
- Create a password generator
- Add more detailed pattern explanations

## License

MIT - Do whatever you want with it bro. Just keep making the internet more secure

---

**Built with ❤️ for better password security awareness, by John**

*Remember: Length > Complexity. "correct horse battery staple" beats "P@ssw0rd1!"*