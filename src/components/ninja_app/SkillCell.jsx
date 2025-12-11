const colorCode = [
  "white",
  "yellow",
  "red",
  "blue",
  "green",
  "purple"
];

const textColorCode = [
  "black",
  "black",
  "white",
  "white",
  "white",
  "white"
]

const SkillCell = ({score}) => {
  console.dir(score)
  let finalScore = score ? score : 0;
    return <td className={`level` + finalScore} style={{color:textColorCode[finalScore],backgroundColor:colorCode[finalScore]}} >{finalScore}</td>
}

export default SkillCell