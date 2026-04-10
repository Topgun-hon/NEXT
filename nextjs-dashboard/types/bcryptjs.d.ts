declare module "bcryptjs" {
  function hash(
    data: string | Buffer,
    saltOrRounds: string | number,
  ): Promise<string>;
  function hash(
    data: string | Buffer,
    saltOrRounds: string | number,
    callback: (err: Error | null, encrypted: string) => void,
  ): void;
  function compare(data: string | Buffer, encrypted: string): Promise<boolean>;
  function compare(
    data: string | Buffer,
    encrypted: string,
    callback: (err: Error | null, isMatch: boolean) => void,
  ): void;
  function genSalt(rounds: number): Promise<string>;
  function genSalt(
    rounds: number,
    callback: (err: Error | null, salt: string) => void,
  ): void;
  const bcrypt: {
    hash: typeof hash;
    compare: typeof compare;
    genSalt: typeof genSalt;
  };
  export default bcrypt;
}
