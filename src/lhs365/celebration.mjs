import { buildReport } from "./admin.mjs";
import { readingStats } from "./reading.mjs";

const award=(people,metric)=>{
  const value=Math.max(0,...people.map(person=>person[metric]));
  return {value,winners:value?people.filter(person=>person[metric]===value).map(({name})=>({name})).sort((a,b)=>a.name.localeCompare(b.name)):[]};
};
export function buildCelebration(roster,books,complete=false){
  // Reuse validation and reject duplicate/corrupt records before calculating awards.
  const report=buildReport(roster,books);
  const eligible=books.filter(book=>book.current>book.start);
  const people=roster.filter(person=>person.active!==false).map(person=>({...person,...readingStats(eligible.filter(book=>book.ownerKey===person.id))}));
  const groups=Object.fromEntries(["student","staff"].map(kind=>{
    const readers=people.filter(person=>person.kind===kind);
    return [kind,{tower:award(readers,"pages"),books:award(readers,"finished"),days:award(readers,"days")}];
  }));
  const houses=report.houses.filter(house=>house.enrolled>0&&house.participants>0);
  const leaders=complete?houses.filter(house=>houses.every(other=>house.participants*other.enrolled>=other.participants*house.enrolled)).map(({name,participants,enrolled,rate})=>({name,participants,enrolled,rate})):[];
  return {community:{pages:report.community.pages,finished:eligible.filter(book=>book.current===book.total).length,participants:report.community.participants},groups,house:{complete,leaders},unmatchedReaders:report.unmatchedReaders};
}
