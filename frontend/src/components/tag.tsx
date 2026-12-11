import { Badge } from "./ui/badge"

type TagProp = {
  name: string
}

const Tag = ({ name }: TagProp) => {
  return (
    <Badge className="flex tags-as-button">{name}</Badge>
  )
}

export default Tag;
