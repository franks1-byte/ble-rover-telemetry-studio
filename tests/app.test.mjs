import assert from 'node:assert/strict';
import test from 'node:test';
import { buildStarterCode, simulateStep } from '../src/engine.js';
test('ble-rover-telemetry-studio converges toward target and emits board sketch', () => {
  const res = simulateStep({ x: 0, y: 0 }, 160, 110, 24);
  assert.ok(res.errorAfter < res.distBefore);
  assert.ok(buildStarterCode().includes('ESP32 + TB6612FNG'));
});
