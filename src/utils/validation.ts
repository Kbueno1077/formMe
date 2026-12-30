import type { Attribute } from './types';

const allowedInputTypes = ['input', 'textarea', 'select', 'radio', 'checkbox', 'website', 'list'];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function isInstanceOfType<T>(obj: any, type: Partial<Record<keyof T, string>>): obj is T {
	return (
		obj &&
		Object.keys(type).every(
			(key) => key in obj && typeof obj[key as keyof T] === type[key as keyof T]
		)
	);
}

const typeDescriptor: Partial<Record<keyof Attribute, string>> = {};

export const validateImportedJson = (jsonData: unknown) => {
	if (!Array.isArray(jsonData)) {
		return false;
	}

	jsonData.forEach((inputData) => {
		if (!allowedInputTypes.includes(inputData.component)) {
			return false;
		}

		if (typeof inputData.id !== 'string' || inputData.component === '') {
			return false;
		}

		if (typeof inputData.index !== 'number') {
			return false;
		}

		if (
			inputData.attributes &&
			!isInstanceOfType<Attribute>(inputData.attributes, typeDescriptor)
		) {
			return false;
		}
	});

	return true;
};

export const toastConfig = (message: string, type: string) => {
	const tones: Record<string, string> = {
		success: 'toast-success',
		warning: 'toast-warning',
		error: 'toast-error'
	};

	return { message, timeout: 5000, classes: Object.hasOwn(tones, type) ? tones[type] : '' };
};
