// Simple logger utility

export class Logger {
  private static prefix = '[LinkedIn Comment Helper]';
  private static isDevelopment = true; // Set to true for debug logs

  static log(...args: unknown[]): void {
    console.log(this.prefix, ...args);
  }

  static error(...args: unknown[]): void {
    console.error(this.prefix, ...args);
  }

  static warn(...args: unknown[]): void {
    console.warn(this.prefix, ...args);
  }

  static debug(...args: unknown[]): void {
    if (this.isDevelopment) {
      console.debug(this.prefix, ...args);
    }
  }
}
