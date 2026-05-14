import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";
import plannerAgent from "./agents/plannerAgent.js";
import reviewerAgent from "./agents/reviewerAgent.js";
import flightAgent from "./agents/flightAgent.js";
import hotelAgent from "./agents/hotelAgent.js";
import readline from "node:readline/promises"; 
import { stdin as input, stdout as output } from "node:process"
export const model = new ChatOpenAI({
    model: "gpt-5-mini",
    apiKey: process.env.OPENAI_API_KEY
});
const rl = readline.createInterface({ input, output });
async function superVisor(userTask) {
    console.log("Supervisor: Analyzing request...");

    const decisionResponse = await model.invoke(`
        You are a Travel Supervisor. Create a detailed execution plan for: "${userTask}".
        Identify 4 agents: Planner, Flight, Hotel, Reviewer.
        Return ONLY a JSON array of objects with "agent" and "responsibilities".
    `);

    const executionPlan = JSON.parse(decisionResponse.content);
    console.log("Execution Plan:", JSON.stringify(executionPlan, null, 2));

    let finalResult = ""; 
    let context = userTask;

    for (const task of executionPlan) {
        const agentName = task.agent; 
        console.log(`Supervisor: Calling ${agentName} Agent...`);

        let agentOutput = "";
        
        if (agentName === "Planner") {
            agentOutput = await plannerAgent(context);
        } else if (agentName === "Flight") {
            agentOutput = await flightAgent(context);
        } else if (agentName === "Hotel") {
            agentOutput = await hotelAgent(context);
        } else if (agentName === "Reviewer") {
            agentOutput = await reviewerAgent(finalResult);
        }

        finalResult += `\n\n--- ${agentName} Results ---\n${agentOutput}`;
        
        context += agentOutput; 
    }

    return finalResult;
}
async function main(){
       try {
        console.log("Welcome to our company for Travel Assistant!");
            const userRequest = await rl.question("Describe your travel plan (e.g., 'I want to visit Rome'): ");

        if (userRequest.trim() === "") {
            console.log("Request cannot be empty.");
        } else {
            const result = await superVisor(userRequest);
            console.log("\n--- Result ---\n");
            console.log(result);
        }
    } catch (error) {
        console.error("An error occurred:", error);
    } finally {
        rl.close();
    }
        };
    main();