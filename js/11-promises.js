const myPromise = new Promise((resolve, reject) => {
    // 1. Do some work here (like fetching data, timing things, etc.)
    let success = true; 
  
    if (success) {
      resolve("Everything worked!"); // Call this to mark it as SUCCESS
    } else {
      reject("Something went wrong."); // Call this to mark it as a FAILURE
    }
  });


  const fetchUsers = () => new Promise(res => setTimeout(() => res("Users Data"), 1000));
  const fetchPosts = () => new Promise(res => setTimeout(() => res("Posts Data"), 2000));
  const fetchStats = () => new Promise(res => setTimeout(() => res("Stats Data"), 1500));
  
  async function loadDashboard() {
    try {
      console.log("Loading dashboard data...");
      
      // Fires all three requests at the exact same time!
      const results = await Promise.all([fetchUsers(), fetchPosts(), fetchStats()]);
      
      // Total wait time is only 2 seconds (the longest promise), NOT 4.5 seconds!
      console.log(results); 
      // Output: ["Users Data", "Posts Data", "Stats Data"]
      
    } catch (error) {
      console.error("Something failed:", error);
    }
  }
  
  loadDashboard();
  