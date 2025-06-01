export const formatCardDate = (start, end, time) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    try {
      const startDate = new Date(start);
      const endDate = new Date(end);
  
      const startDay = startDate.getDate();
      const endDay = endDate.getDate();
      const endMonth = months[endDate.getMonth()];
  
      let timeStr = "";
      if (time) {
        const [hourStr, minuteStr] = time.split(":");
        let hour = parseInt(hourStr, 10);
        const minute = minuteStr;
        const ampm = hour >= 12 ? "pm" : "am";
        hour = hour % 12 || 12;
        timeStr = ` @ ${hour}:${minute}${ampm}`;
      }
  
      return `${startDay} - ${endDay} ${endMonth}${timeStr}`;
    } catch {
      return "";
    }
  };
  