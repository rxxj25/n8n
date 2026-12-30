import type { IExecuteFunctions } from 'n8n-workflow';
import { mockDeep } from 'vitest-mock-extended';

import * as genericFunctions from '../GenericFunctions';
import { Xero } from '../Xero.node';

describe('Xero', () => {
	it('sends the new contact of an invoice', async () => {
		const request = vi.spyOn(genericFunctions, 'xeroApiRequest').mockResolvedValue({});
		const context = mockDeep<IExecuteFunctions>();
		context.getInputData.mockReturnValue([{ json: {} }]);
		context.getCredentials.mockResolvedValue({ organizationId: 1 });
		context.getNode.mockReturnValue({ typeVersion: 1 } as never);
		const parameters: Record<string, unknown> = {
			resource: 'invoice',
			operation: 'update',
			organizationId: 'org',
			invoiceId: 'inv',
			updateFields: { contactId: 'contact-1' },
		};
		context.getNodeParameter.mockImplementation(
			(name: string, _index?: number, fallback?: unknown) =>
				(parameters[name] ?? fallback) as never,
		);
		context.helpers.returnJsonArray.mockReturnValue([]);
		context.helpers.constructExecutionMetaData.mockReturnValue([]);

		await new Xero().execute.call(context);

		expect(request.mock.calls[0][2]).toMatchObject({ Contact: { ContactID: 'contact-1' } });
	});
});
