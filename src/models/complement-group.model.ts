import { Option } from "./option.model";

export class ComplementGroup {
  constructor(
    public id: string,
    public name: string,
    public min: number,
    public max: number,
    public options: Option[]
  ) {}
}
