import Exercise from "../models/Exercise";

export class ExerciseSeedService {

  static async seedExercises() {

    try {

      const exercises = [
        {
          name: "Squat",
          description: "Lower body exercise",
          instructions: [
            "Stand straight",
            "Lower your body",
            "Stand back up"
          ],
          difficulty: "beginner",
          duration: 300,
          targetMuscles: ["legs"],
          category: "strength"
        },
        {
          name: "Push Up",
          description: "Upper body exercise",
          instructions: [
            "Start plank position",
            "Lower chest",
            "Push back up"
          ],
          difficulty: "beginner",
          duration: 240,
          targetMuscles: ["chest"],
          category: "strength"
        }
      ];

      console.log("Seeding exercises...");

      const result = await Exercise.insertMany(exercises);

      console.log("Inserted exercises:", result);

      const count = await Exercise.countDocuments();

      console.log("Total exercises in DB:", count);

    } catch (error) {

      console.error("SEED ERROR:", error);

      throw error;

    }

  }

}