import type {StructuredSummary} from '../types'
export async function generateSummary(_text?:string,_file?:{base64:string;mimeType:string}):Promise<StructuredSummary>{
 return {documentTitle:'Sample LC 001',executiveSummary:'Fictional example. This preview does not read the supplied file.',
 keyHighlights:['Sample order for 500 units'],importantDates:['2026-06-12'],actionItems:['Compare the sample order quantity'],peopleOrEntities:['Sample Textiles'],category:'Sample',
 tradeDetails:{lcNumber:'SAMPLE-LC-001',applicant:'Sample Textiles',beneficiary:'Example Apparel',amountAndCurrency:'USD 1,125'},
 tradeCompliance:{isTradeDocument:true,extractedDetails:{},rules:[{ruleName:'Sample review',passed:false,explanation:'No automatic analysis is performed.'}]}}
}
