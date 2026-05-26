export type TroubleshootingCase = {
  keywords: string[];
  meaning: string;
  cause: string;
  resolution: string;
  notes: string;
};

export const cases: TroubleshootingCase[] = [
  {
    keywords: ["duplicate", "supplier", "vendor"],
    meaning:
      "This error indicates that a duplicate supplier entry already exists.",

    cause:
      "The supplier/vendor ID has already been added to the item.",

    resolution:
      "Use the Find hyperlink to search the existing supplier ID. Review the supplier locations before adding a new entry. If location 001 already exists and 002 is needed, add a new supplier location instead of another supplier line.",

    notes:
      "Duplicate keys are not allowed for this PeopleSoft record definition.",
  },

  {
  keywords: ["item description", "item", "description", "cfq_cw_po_item_usage"],
  meaning:
    "Before updating an item description, you should confirm whether the item is used by other departments or active purchase orders.",
  cause:
    "Changing the description may affect inventory items, suppliers, or existing purchasing records.",
  resolution:
    "Run query CFQ_CW_PO_ITEM_USAGE in Query Viewer. Enter the Item ID with leading zeros. Review the results, including suppliers, buyer IDs, approval status, and whether multiple departments use the item. If it appears to belong to the same department and there are no active concerns, proceed with updating the description.",
  notes:
    "Check buyer IDs and supplier/location usage before making changes."
},

{
  keywords: ["item", "not found", "inventory item", "missing item"],

  meaning:
    "The inventory item could not be found during the transaction or search process.",

  cause:
    "The item may belong to a different business unit, be inactive, or not be defined for the selected inventory business unit.",

  resolution:
    "Verify the correct business unit is being used. Check the item status and confirm the item exists under the appropriate inventory business unit setup.",

  notes:
    "Items may exist in one business unit but not another. Verify inventory setup before creating a duplicate item."
},
];