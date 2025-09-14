export class TestLogger {
  static logStep(step: string) {
    console.log(`[STEP] ${new Date().toISOString()} - ${step}`);
  }
  static logError(error: string) {
    console.error(`[ERROR] ${new Date().toISOString()} - ${error}`);
  }
}
