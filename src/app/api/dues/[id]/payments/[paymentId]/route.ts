import { NextResponse } from 'next/server';
import { getShopState, saveShopState } from '@/lib/store';
import { deleteDuePayment } from '@/utils/shopLogic';

export const dynamic = 'force-dynamic';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string; paymentId: string }> }
) {
  try {
    const { id, paymentId } = await params;
    const actor = new URL(request.url).searchParams.get('actor') || 'OWNER';
    const shopState = await getShopState();
    const { nextState, updatedDue } = deleteDuePayment(
      shopState,
      id,
      paymentId,
      actor,
      new Date().toISOString()
    );
    await saveShopState(nextState);
    return NextResponse.json({ due: updatedDue, state: nextState });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 400 });
  }
}
