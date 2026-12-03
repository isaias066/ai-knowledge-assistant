import { describe, expect, it } from 'vitest';

import { isVerifiedFreeTextModel } from '../src/ai/openRouter.js';

const freeModel = {
  id: 'vendor/model:free',
  pricing: { prompt: '0', completion: '0', request: '0' },
  architecture: {
    input_modalities: ['text'],
    output_modalities: ['text'],
  },
};

describe('Política de modelos gratuitos', () => {
  it('acepta un modelo :free con precio cero y texto', () => {
    expect(isVerifiedFreeTextModel(freeModel, 'vendor/model:free')).toBe(true);
  });

  it('rechaza un id sin sufijo :free', () => {
    const paid = { ...freeModel, id: 'vendor/model' };
    expect(isVerifiedFreeTextModel(paid, 'vendor/model')).toBe(false);
  });

  it('rechaza si algún precio no es cero', () => {
    const costly = {
      ...freeModel,
      pricing: { prompt: '0.000001', completion: '0', request: '0' },
    };
    expect(isVerifiedFreeTextModel(costly, 'vendor/model:free')).toBe(false);
  });

  it('rechaza si no admite texto', () => {
    const image = {
      ...freeModel,
      architecture: { input_modalities: ['image'], output_modalities: ['text'] },
    };
    expect(isVerifiedFreeTextModel(image, 'vendor/model:free')).toBe(false);
  });

  it('rechaza datos con formato inválido', () => {
    expect(isVerifiedFreeTextModel({ foo: 'bar' }, 'vendor/model:free')).toBe(false);
  });
});
