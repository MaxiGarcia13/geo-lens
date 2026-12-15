export function jsonText(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

export function toolError(message: string) {
  return {
    content: [
      { type: 'text' as const, text: message },
    ],
    isError: true as const,
  };
}

export function toolJson(value: unknown) {
  return {
    content: [
      {
        type: 'text' as const,
        text: jsonText(value),
      },
    ],
  };
}
