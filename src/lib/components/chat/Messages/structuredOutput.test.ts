import { describe, expect, it } from 'vitest';

import { buildOutputDisplayItems } from './structuredOutput';

describe('buildOutputDisplayItems', () => {
	it('hides reasoning output while preserving assistant text', () => {
		const items = buildOutputDisplayItems([
			{
				type: 'reasoning',
				summary: [{ type: 'summary_text', text: 'Internal reasoning' }],
				status: 'completed'
			},
			{
				type: 'message',
				content: [{ type: 'output_text', text: 'The answer' }]
			}
		]);

		expect(items).toEqual([
			{
				type: 'message',
				id: 'message-1',
				text: 'The answer'
			}
		]);
	});
});
