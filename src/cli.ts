import { pathToFileURL } from 'node:url';
import { ConversionError, convertInteger, MAX_BASE, MIN_BASE } from './convert.ts';

export interface CliOptions {
  input: string;
  from: number;
  to: number;
  group: number;
  uppercase: boolean;
  help: boolean;
}

const HELP = `Usage: baseconv <integer> --from <base> --to <base> [options]

Options:
  --from <base>       source base, ${MIN_BASE}-${MAX_BASE} (default: 10)
  --to <base>         target base, ${MIN_BASE}-${MAX_BASE} (default: 16)
  --group <size>      group output every size digits, 0 disables (default: 4)
  --no-uppercase      print lowercase digits
  -h, --help          show this help
`;

function readInteger(args: string[], index: number, flag: string): number {
  const raw = args[index];
  if (raw === undefined) {
    throw new ConversionError(`${flag} needs a value`);
  }
  const value = Number(raw);
  if (!Number.isInteger(value)) {
    throw new ConversionError(`${flag} must be an integer`);
  }
  return value;
}

export function parseCli(argv: string[]): CliOptions {
  const args = argv.slice(2);
  let input: string | undefined;
  let from = 10;
  let to = 16;
  let group = 4;
  let uppercase = true;
  let help = false;

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === '-h' || arg === '--help') {
      help = true;
      continue;
    }
    if (arg === '--from') {
      from = readInteger(args, index + 1, '--from');
      index += 1;
      continue;
    }
    if (arg === '--to') {
      to = readInteger(args, index + 1, '--to');
      index += 1;
      continue;
    }
    if (arg === '--group') {
      group = readInteger(args, index + 1, '--group');
      index += 1;
      continue;
    }
    if (arg === '--no-uppercase') {
      uppercase = false;
      continue;
    }
    if (arg.startsWith('-') && arg !== '-') {
      throw new ConversionError(`unknown option ${arg}`);
    }
    if (input !== undefined) {
      throw new ConversionError('only one input value is allowed');
    }
    input = arg;
  }

  if (help) {
    return { input: input ?? '', from, to, group, uppercase, help };
  }
  if (input === undefined) {
    throw new ConversionError('missing integer to convert');
  }
  return { input, from, to, group, uppercase, help };
}

export function main(argv = process.argv): number {
  try {
    const options = parseCli(argv);
    if (options.help) {
      process.stdout.write(HELP);
      return 0;
    }
    const output = convertInteger(options.input, options.from, options.to, options.group, options.uppercase);
    console.log(output);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`baseconv: ${message}`);
    return 2;
  }
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main();
}
