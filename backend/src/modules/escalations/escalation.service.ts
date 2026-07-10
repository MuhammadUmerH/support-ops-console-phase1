import { EscalationRepository } from "./escalation.repository";
import { AppError } from "../../shared/errors/AppError";
import { CreateEscalationDto } from "./escalation.types";

export class EscalationService {
  private repository = new EscalationRepository();

  async createEscalation(data: CreateEscalationDto) {
    const existing = await this.repository.findByConversation(
      data.conversationId,
    );

    if (existing) {
      throw new AppError("This conversation has already been escalated.", 409);
    }

    return this.repository.create(data);
  }

  async getPendingEscalations() {
    return this.repository.findAllPending();
  }

  async getEscalations() {
    return this.repository.findAll();
  }

  async getEscalation(id: string) {
    const escalation = await this.repository.findById(id);

    if (!escalation) {
      throw new AppError("Escalation not found", 404);
    }

    return escalation;
  }

  async approveEscalation(escalationId: string, reviewerId: string) {
    try {
      return await this.repository.approveWithTransaction(
        escalationId,
        reviewerId,
      );
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Escalation not found") {
          throw new AppError(error.message, 404);
        }

        if (error.message === "Already processed") {
          throw new AppError(error.message, 409);
        }
        if (error.message === "Order already refunded") {
          throw new AppError(error.message, 409);
        }
      }

      throw error;
    }
  }

  async rejectEscalation(escalationId: string, reviewerId: string) {
    try {
      return await this.repository.rejectWithTransaction(
        escalationId,
        reviewerId,
      );
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Escalation not found") {
          throw new AppError(error.message, 404);
        }

        if (error.message === "Already processed") {
          throw new AppError(error.message, 409);
        }

        if (error.message === "Order already refunded") {
          throw new AppError(error.message, 409);
        }
      }

      throw error;
    }
  }
}
