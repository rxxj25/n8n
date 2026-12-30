import type { IExecuteFunctions } from 'n8n-workflow';
import { mockDeep } from 'vitest-mock-extended';

import * as genericFunctions from '../GenericFunctions';
import { ClickUp } from '../ClickUp.node';

describe('ClickUp', () => {
	it('sends the guest permissions', async () => {
		const request = vi.spyOn(genericFunctions, 'clickupApiRequest').mockResolvedValue({});
		const context = mockDeep<IExecuteFunctions>();
		context.getInputData.mockReturnValue([{ json: {} }]);
		context.getNode.mockReturnValue({ typeVersion: 1 } as never);
		const parameters: Record<string, unknown> = {
			resource: 'guest',
			operation: 'update',
			team: '1',
			guest: '2',
			updateFields: {
				can_edit_tags: true,
				can_see_time_spend: false,
				can_see_time_estimated: true,
			},
		};
		context.getNodeParameter.mockImplementation(
			(name: string, _index?: number, fallback?: unknown) =>
				(parameters[name] ?? fallback) as never,
		);
		context.helpers.returnJsonArray.mockReturnValue([]);
		context.helpers.constructExecutionMetaData.mockReturnValue([]);

		await new ClickUp().execute.call(context);

		expect(request.mock.calls[0][2]).toEqual({
			can_edit_tags: true,
			can_see_time_spend: false,
			can_see_time_estimated: true,
		});
	});
});
