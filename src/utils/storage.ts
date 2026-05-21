import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveTasks = async (tasks : any) =>{
    try{
        await AsyncStorage.setItem("TASKS",
            JSON.stringify(tasks)
        );
    } catch (error){
        console.log(error);
    }
    };

    export const loadTasks = async () => {
        try{
            const data = await AsyncStorage.getItem("TASKS");
            return data ? JSON.parse(data) : [];
        } catch (error){
            console.log(error);
            return [];
        }
    };