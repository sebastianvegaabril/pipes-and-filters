import { Request, Response } from "express";
import { Pipeline } from "../pipeline/Pipeline";
import { QueueFactory } from "../pipeline/QueueFactory";
import {
  toLowercaseWithSpaces,
  toUppercase,
  replaceSpacesWithDots,
} from "../filters/filters";
import { CustomData } from "../data-structure/CustomData";

export class DataController {
  public async processData(req: Request, res: Response): Promise<void> {
    try {
      if (!req.body.data) {
        console.log("Error: No data received");
        res.status(400).json({ message: "No data received" });
        return;
      }
      const inputData: CustomData = { data: req.body.data };

      const pipeline = new Pipeline<CustomData>(
        [toLowercaseWithSpaces, toUppercase, replaceSpacesWithDots],
        () =>
          QueueFactory.getQueueFactory<CustomData>(
            `processData-${Date.now()}-${Math.random()}`
          )
      );

      let responded = false;

      pipeline.once("finalOutput", (output: CustomData) => {
        if (!responded) {
          responded = true;
          res.status(200).json({
            message: "Data processed successfully",
            processedData: output.data,
          });
        }
      });

      pipeline.once("errorInFilter", (error: Error, data) => {
        if (!responded) {
          responded = true;
          console.error("Error in filter:", error.message);
          res.status(500).json({
            message: "Error processing data",
            error: error.message,
            data,
          });
        }
      });

      await pipeline.processInput(inputData);
    } catch (error) {
      console.error("Error processing data:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
}
