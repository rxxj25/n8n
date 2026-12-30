import type { IExecuteFunctions } from 'n8n-workflow';
import { mockDeep } from 'vitest-mock-extended';

import * as genericFunctions from '../GenericFunctions';
import { Mailchimp } from '../Mailchimp.node';

describe('Mailchimp', () => {
	it('sends Exclude Fields when listing campaigns', async () => {
		const request = vi.spyOn(genericFunctions, 'mailchimpApiRequest').mockResolvedValue({});
		const context = mockDeep<IExecuteFunctions>();
		context.getInputData.mockReturnValue([{ json: {} }]);
		context.getNode.mockReturnValue({ typeVersion: 1 } as never);
		const parameters: Record<string, unknown> = {
			resource: 'campaign',
			operation: 'getAll',
			returnAll: false,
			limit: 10,
			options: { excludeFields: ['campaigns.id', 'campaigns.status'] },
		};
		context.getNodeParameter.mockImplementation(
			(name: string, _index?: number, fallback?: unknown) =>
				(parameters[name] ?? fallback) as never,
		);
		context.helpers.returnJsonArray.mockReturnValue([]);
		context.helpers.constructExecutionMetaData.mockReturnValue([]);

		await new Mailchimp().execute.call(context);

		expect(request.mock.calls[0][3]).toMatchObject({
			exclude_fields: 'campaigns.id,campaigns.status',
		});
	});
});
