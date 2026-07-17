const checkDate = (req, res, next) => {
    req= new Date
  const day = req.getDay();
  const hour = req.getHours();
//   console.log(day,hour)
  day == 6 || day == 0 || hour < 9 || hour > 17
    ? res.send(
        "The web application is only available during working hours (Monday to Friday,  from 9 to 17).",
      )
    : next();
};

module.exports=checkDate
