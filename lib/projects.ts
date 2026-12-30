import records from './projects.json';
export type Project = {slug:string;title:string;category:'Residential'|'Commercial';location?:string;status:'Completed'|'Ongoing'|'Concept';description:string;scope:string;concept:string;images:{src:string;alt:string}[]};
export const projects=records as Project[];
