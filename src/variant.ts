// Which application this build is tailored for.
// Default ("eql") is the live site. Set PUBLIC_VARIANT=cricket to build the Cricket Australia version.
export type Variant = 'eql' | 'cricket';
export const VARIANT: Variant = import.meta.env.PUBLIC_VARIANT === 'cricket' ? 'cricket' : 'eql';

export const RESEARCH = {
  eql: { slug: 'eql', label: 'EQL Research' },
  cricket: { slug: 'cricket-australia', label: 'Cricket Australia' },
}[VARIANT];
