import { beforeEach, describe, expect, it } from "vitest";
import { Status } from "../domain/WithdrawalMethod";
import { resetDb } from "../repositories/__test__/resetDb";
import { db } from "../repositories/inMemoryDb";
import { ApiError } from "../shared/errors";
import { createWithdrawal } from "./createWithdrawal";

describe("createWithdrawal", () => {
  beforeEach(() => {
    resetDb();
  });

  it("creates a withdrawal and updates balance and movements (happy path)", () => {
    const result = createWithdrawal({
      methodId: "acc_001",
      amount: 5,
    });

    expect(result.newBalance).toBe(10);
    expect(db.balance).toBe(10);

    expect(db.movements[0]).toMatchObject({
      label: Status.WITHDRAWAL,
      amount: -5,
    });

    expect(result.withdrawalId).toMatch(/^wd_/);
  });

  it("throws method_not_found when method does not exist", () => {
    try {
      createWithdrawal({
        methodId: "acc_999",
        amount: 5,
      });
      throw new Error("Expected to throw");
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      const apiErr = err as ApiError;
      expect(apiErr.code).toBe("method_not_found");
      expect(apiErr.status).toBe(404);
    }
  });

  it("throws insufficient_balance when amount is greater than balance", () => {
    try {
      createWithdrawal({
        methodId: "acc_001",
        amount: 50,
      });
      throw new Error("Expected to throw");
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      const apiErr = err as ApiError;
      expect(apiErr.code).toBe("insufficient_balance");
      expect(apiErr.status).toBe(409);
    }
  });
});
