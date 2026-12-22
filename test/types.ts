// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other.
import accepts = require('..')
import implementation = require('../src/index')
import type { IncomingMessage } from 'node:http'
import type { Http2ServerRequest } from 'node:http2'

const declared: typeof accepts = implementation
const implemented: typeof implementation = accepts
void [declared, implemented]

// the namespace's types and the source's are the same types
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
const sameAccepts: Same<accepts.Accepts, implementation.Accepts> = true
const sameRequest: Same<accepts.Request, implementation.Request> = true
const sameConstructor: Same<accepts.Constructor, implementation.Constructor> = true
void [sameAccepts, sameRequest, sameConstructor]

// what code typed against @types/accepts writes
declare const req: IncomingMessage
const accept: accepts.Accepts = accepts(req)
const type: string | false | string[] = accept.type(['json', 'text'])
const types: string | false | string[] = accept.types('html', 'json')
const charsets: string[] = accept.charsets()
const charset: string | false = accept.charset('utf-8')
const encoding: string | false = accept.encoding(['gzip', 'identity'])
const languages: string[] = accept.languages()
const lang: string | false = accept.lang('en', 'fr')
void [type, types, charsets, charset, encoding, languages, lang]

// and what 2.0.0 has beyond it
declare const req2: Http2ServerRequest
const created: accepts.Accepts = new accepts(req2)
void created

// @ts-expect-error the request needs headers
accepts({})
// @ts-expect-error the values are strings
accept.charsets([1])
// @ts-expect-error with a list, the answer is a string or false
const wrong: string[] = accept.charsets(['utf-8'])
void wrong
