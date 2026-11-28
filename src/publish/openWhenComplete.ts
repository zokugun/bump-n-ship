
import { logger } from '@zokugun/cli-utils';
import { stringifyError } from '@zokugun/xtry';
import open from 'tiny-open';
import { setTimeout } from 'node:timers/promises';

export async function openWhenComplete(url: string | undefined, delay: number | undefined, dryRun: boolean): Promise<void> {
	if(!url || dryRun) {
		return;
	}

	if(delay) {
		await setTimeout(delay * 1000);
	}

	try {
		if(!(await open(url))) {
			logger.info(`Failed to open ${url}.`);
		}
	}
	catch(error) {
		logger.info(`Failed to open ${url}: ${stringifyError(error)}`);
	}
}
