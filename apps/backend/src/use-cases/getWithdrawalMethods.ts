import { db } from "../repositories/inMemoryDb";

export function getWithdrawalMethods() {
  return {
    methods: db.methods,
  };
}
