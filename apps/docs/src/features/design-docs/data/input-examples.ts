export const INPUT_EXAMPLES = {
  hero: `import { Input } from "@kura-kit/ui/input";

export function InputDemo() {
  return <Input type="email" placeholder="name@example.com" className="max-w-xs" />;
}`,
  importCode: `import { Input } from "@kura-kit/ui/input";`,
  usageCode: `<Input type="url" placeholder="https://example.com" />`,
  sizes: `import { Input } from "@kura-kit/ui/input";

export function InputSizes() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input size="sm" placeholder="Small 32px" />
      <Input size="default" placeholder="Default 36px" />
      <Input size="lg" placeholder="Large 44px" />
    </div>
  );
}`,
  prefix: `import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@kura-kit/ui/input-group";

export function InputWithPrefix() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput stripPrefixes="https://" placeholder="example.com" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>file://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput stripPrefixes="file://" placeholder="/path/to/file" />
      </InputGroup>
    </div>
  );
}`,
  withLabel: `import { Input } from "@kura-kit/ui/input";
import { Label } from "@kura-kit/ui/label";

export function InputWithLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="service-url" required>
        Service URL
      </Label>
      <Input
        id="service-url"
        type="url"
        required
        placeholder="https://example.com/api"
      />
    </div>
  );
}`,
  states: `import { Input } from "@kura-kit/ui/input";

export function InputStates() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Input
          invalid
          defaultValue="invalid-url"
          aria-describedby="url-error"
        />
        <p id="url-error" className="text-xs text-danger-text">
          Please enter a valid URL.
        </p>
      </div>
      <Input readOnly defaultValue="https://example.com/v1" />
      <Input disabled placeholder="Disabled input" />
    </div>
  );
}`,
  withButton: `import { Button } from "@kura-kit/ui/button";
import { Input } from "@kura-kit/ui/input";

export function InputWithButton() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Input type="email" placeholder="name@example.com" />
      <Button>Submit</Button>
    </div>
  );
}`,
  file: `import { Input } from "@kura-kit/ui/input";
import { Label } from "@kura-kit/ui/label";

export function InputFile() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="upload-file">Upload File</Label>
      <Input id="upload-file" type="file" />
    </div>
  );
}`,
} as const;
