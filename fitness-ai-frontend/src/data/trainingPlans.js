// src/data/trainingPlans.js

export const trainingPlans = [
    {
        goal: 'muscle_gain',
        name: 'Hybrid Strength & Size Plan',
        description: 'A 5-day plan focusing on lifting for muscle growth, with complementary activities.',
        schedule: [
            { day: 'Monday', focus: 'Strength: Chest & Triceps', exercises: ['Bench Press: 3 sets', 'Incline Dumbbell Press: 3 sets'] },
            { day: 'Tuesday', focus: 'Strength: Back & Biceps', exercises: ['Deadlifts: 3 sets', 'Pull-ups: 3 sets'] },
            { day: 'Wednesday', focus: 'Active Recovery & Mobility', exercises: ['30 min Yoga Session', 'Foam Rolling'] },
            { day: 'Thursday', focus: 'Strength: Legs', exercises: ['Squats: 4 sets', 'Leg Press: 3 sets'] },
            { day: 'Friday', focus: 'Sport: Basketball', exercises: ['1 hour of pickup games or drills'] },
            { day: 'Saturday', focus: 'Strength: Shoulders & Core', exercises: ['Overhead Press: 3 sets', 'Plank: 3 sets'] },
            { day: 'Sunday', focus: 'Rest', exercises: [] },
        ],
    },
    {
        goal: 'cardio_endurance',
        name: '5K Runner\'s Prep Plan',
        description: 'A plan to build cardiovascular endurance for running a 5K, supplemented with strength work.',
        schedule: [
            { day: 'Monday', focus: 'Easy Run', exercises: ['3km run at a comfortable pace'] },
            { day: 'Tuesday', focus: 'Cross-Training: Swimming', exercises: ['45-minute swim, focusing on consistent laps'] },
            { day: 'Wednesday', focus: 'Interval Run (HIIT)', exercises: ['Warm-up, then 8x 400m sprints with 400m jog recovery'] },
            { day: 'Thursday', focus: 'Full Body Strength', exercises: ['Squats, Lunges, Push-ups, Rows (3 sets each)'] },
            { day: 'Friday', focus: 'Long Run', exercises: ['5-6km run at a steady, slow pace'] },
            { day: 'Saturday', focus: 'Active Recovery', exercises: ['30 min brisk walk or light cycling'] },
            { day: 'Sunday', focus: 'Rest', exercises: [] },
        ],
    },
    {
        goal: 'general_fitness',
        name: 'All-Round Fitness Plan',
        description: 'A balanced weekly plan incorporating strength, cardio, and flexibility.',
        schedule: [
            { day: 'Monday', focus: 'Full Body Strength A', exercises: ['Squats, Bench Press, Rows (3 sets each)'] },
            { day: 'Tuesday', focus: 'Cardio: Cycling', exercises: ['45-minute moderate intensity ride'] },
            { day: 'Wednesday', focus: 'Flexibility: Yoga', exercises: ['1 hour Vinyasa Flow Yoga class or session'] },
            { day: 'Thursday', focus: 'Full Body Strength B', exercises: ['Deadlifts, Overhead Press, Pull-ups (3 sets each)'] },
            { day: 'Friday', focus: 'HIIT Workout', exercises: ['20-minute bodyweight circuit (Burpees, Jump Squats, etc.)'] },
            { day: 'Saturday', focus: 'Recreation: Hiking or Sport', exercises: ['Go for a long hike or play a sport you enjoy'] },
            { day: 'Sunday', focus: 'Rest', exercises: [] },
        ],
    }
];